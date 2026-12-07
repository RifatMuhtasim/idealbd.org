import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { createServer, defineConfig, type Plugin } from 'vite'

/** Fonts used above the fold, per language. Preloading them avoids a late swap (and layout shift). */
const PRELOAD_FONTS = {
  en: [/inter-latin-400-normal-[\w-]+\.woff2$/, /plus-jakarta-sans-latin-800-normal-[\w-]+\.woff2$/],
  bn: [
    /hind-siliguri-bengali-400-normal-[\w-]+\.woff2$/,
    /hind-siliguri-bengali-600-normal-[\w-]+\.woff2$/,
    /anek-bangla-bengali-600-normal-[\w-]+\.woff2$/,
  ],
}

/**
 * Adds a tiny inline script at the top of <head> that, before anything renders:
 * 1. picks the language the same way src/i18n.tsx does (?lang=, saved choice, browser language),
 * 2. sets <html lang>, so the Bangla fonts and sizes apply from the very first paint, and
 * 3. preloads that language's main fonts.
 */
function languageBoot(): Plugin {
  return {
    name: 'iks-language-boot',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        const files = Object.keys(ctx.bundle ?? {})
        const pick = (res: RegExp[]) => res.flatMap((re) => files.filter((f) => re.test(f))).map((f) => `/${f}`)
        const fonts = JSON.stringify({ en: pick(PRELOAD_FONTS.en), bn: pick(PRELOAD_FONTS.bn) })
        const code = `(function(){try{var q=new URLSearchParams(location.search).get('lang'),s=null;try{s=localStorage.getItem('iks-lang')}catch(e){}var ok=function(v){return v==='en'||v==='bn'};var l=ok(q)?q:ok(s)?s:((navigator.language||'').toLowerCase().indexOf('bn')===0?'bn':'en');document.documentElement.lang=l;var F=${fonts};F[l].forEach(function(h){var k=document.createElement('link');k.rel='preload';k.as='font';k.type='font/woff2';k.crossOrigin='anonymous';k.href=h;document.head.appendChild(k)})}catch(e){}})()`
        return [{ tag: 'script', children: code, injectTo: 'head-prepend' as const }]
      },
    },
  }
}

const SITE_URL = 'https://www.idealbd.org'

const escapeAttr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

/**
 * After the build, writes a copy of index.html for each page (dist/about.html,
 * dist/classes/play.html, …) with that page's English title, description, canonical URL and
 * hreflang links. Cloudflare serves /about from about.html, so link previews (WhatsApp,
 * Facebook) and crawlers that don't run JavaScript see the real page instead of the home page.
 * Titles and descriptions come from src/seo/routes.ts, the same source the pages use.
 */
function prerenderHeads(): Plugin {
  let outDir = 'dist'
  return {
    name: 'iks-prerender-heads',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      const server = await createServer({ configFile: false, logLevel: 'silent', server: { middlewareMode: true }, appType: 'custom' })
      try {
        const { content } = await server.ssrLoadModule('/src/data/content.ts')
        const { STATIC_ROUTES, routeMeta } = await server.ssrLoadModule('/src/seo/routes.ts')
        const template = await readFile(resolve(outDir, 'index.html'), 'utf8')

        for (const path of STATIC_ROUTES as readonly string[]) {
          if (path === '/') continue
          const meta = routeMeta(content.en, path) as { title: string; description: string }
          const url = `${SITE_URL}${path}`
          const title = escapeAttr(meta.title)
          const desc = escapeAttr(meta.description)
          const swaps: [RegExp, string][] = [
            [/<title>[^<]*<\/title>/, `<title>${title}</title>`],
            [/(<meta name="description" content=")[^"]*/, `$1${desc}`],
            [/(<meta property="og:title" content=")[^"]*/, `$1${title}`],
            [/(<meta property="og:description" content=")[^"]*/, `$1${desc}`],
            [/(<meta property="og:url" content=")[^"]*/, `$1${url}`],
            [/(<meta name="twitter:title" content=")[^"]*/, `$1${title}`],
            [/(<meta name="twitter:description" content=")[^"]*/, `$1${desc}`],
            [/(<link rel="canonical" href=")[^"]*/, `$1${url}`],
            [/(<link rel="alternate" hreflang="en" href=")[^"]*/, `$1${url}`],
            [/(<link rel="alternate" hreflang="bn" href=")[^"]*/, `$1${url}?lang=bn`],
            [/(<link rel="alternate" hreflang="x-default" href=")[^"]*/, `$1${url}`],
          ]
          let html = template
          for (const [re, value] of swaps) {
            if (!re.test(html)) throw new Error(`prerender-heads: ${re} not found in index.html`)
            html = html.replace(re, value)
          }
          const file = resolve(outDir, `.${path}.html`)
          await mkdir(dirname(file), { recursive: true })
          await writeFile(file, html)
        }
      } finally {
        await server.close()
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), languageBoot(), prerenderHeads()],
  server: {
    // `npm run dev:api` runs the Worker (API + local D1/R2/Queue) on 8787.
    proxy: { '/api': 'http://localhost:8787' },
  },
})
