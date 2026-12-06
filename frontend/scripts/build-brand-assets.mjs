// Builds every logo/icon file in public/ from the master logo in brand/logo-source.svg.
// Run from frontend/:  node scripts/build-brand-assets.mjs
// Outputs are committed, so this only needs to run again when the logo changes.
import { readFileSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'
import { optimize } from 'svgo'

const SOURCE = 'brand/logo-source.svg'
const src = readFileSync(SOURCE, 'utf8')

/** Returns the full <g id="…">…</g> element, honouring nested groups. */
function group(svg, id) {
  const start = svg.indexOf(`<g id="${id}"`)
  if (start < 0) throw new Error(`group #${id} not found in ${SOURCE}`)
  const re = /<g[\s>]|<\/g>/g
  re.lastIndex = start
  let depth = 0
  for (let m = re.exec(svg); m; m = re.exec(svg)) {
    depth += m[0] === '</g>' ? -1 : 1
    if (depth === 0) return svg.slice(start, m.index + 4)
  }
  throw new Error(`group #${id} is not closed`)
}

const svgoConfig = {
  multipass: true,
  floatPrecision: 1, // coordinates are in the ±1000 range, so 0.1 units is invisible
  plugins: ['preset-default'], // svgo 4 keeps <title> by default
}

function save(file, svg) {
  const { data } = optimize(svg, { ...svgoConfig, path: file })
  writeFileSync(file, data)
  console.log(`${file}  ${(data.length / 1024).toFixed(1)} KB`)
  return data
}

// 1. Full logo (seal, laurel, ribbon). The old file name stays as a copy for links already shared.
const full = save('public/logo.svg', src)
writeFileSync('public/Ideal-Kindergarten-School-logo.svg', full)

// 2. Mark: the round seal with the book emblem, on a square canvas. Used in the header and as favicon.
const mark = save(
  'public/logo-mark.svg',
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-640 -640 1280 1280" width="1280" height="1280">` +
    `<title>Ideal Kindergarten School</title>${group(src, 'seal')}${group(src, 'emblem')}</svg>`,
)
writeFileSync('public/favicon.svg', mark)

// 3. Raster icons: the mark on a white square with a little breathing room.
async function icon(size, file, pad = 0.08) {
  const inner = Math.round(size * (1 - pad * 2))
  const art = await sharp(Buffer.from(mark), { density: 300 }).resize(inner, inner).png().toBuffer()
  const off = Math.round((size - inner) / 2)
  const out = await sharp({ create: { width: size, height: size, channels: 4, background: '#ffffff' } })
    .composite([{ input: art, top: off, left: off }])
    .png({ compressionLevel: 9, palette: size <= 64 })
    .toBuffer()
  if (file) writeFileSync(file, out)
  return out
}

await icon(180, 'public/apple-touch-icon.png')
await icon(192, 'public/logo-192.png')
await icon(512, 'public/logo-512.png')
// Header mark at 1x/2x (40px tall in the header), transparent background.
for (const px of [48, 96]) {
  await sharp(Buffer.from(mark), { density: 300 }).resize(px, px).webp({ quality: 90 }).toFile(`public/logo-mark-${px}.webp`)
}

// 4. favicon.ico: a 32px PNG inside an ICO container (supported by every current browser).
const png32 = await icon(32, null, 0.02)
const header = Buffer.alloc(22)
header.writeUInt16LE(0, 0) // reserved
header.writeUInt16LE(1, 2) // type: icon
header.writeUInt16LE(1, 4) // one image
header.writeUInt8(32, 6) // width
header.writeUInt8(32, 7) // height
header.writeUInt8(0, 8) // palette
header.writeUInt8(0, 9) // reserved
header.writeUInt16LE(1, 10) // colour planes
header.writeUInt16LE(32, 12) // bits per pixel
header.writeUInt32LE(png32.length, 14) // image size
header.writeUInt32LE(22, 18) // image offset
writeFileSync('public/favicon.ico', Buffer.concat([header, png32]))

console.log('done: logo.svg, logo-mark.svg, favicon.svg/ico, apple-touch-icon, logo-192/512, logo-mark-48/96.webp')
