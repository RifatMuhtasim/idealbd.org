import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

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

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), languageBoot()],
  server: {
    // `npm run dev:api` runs the Worker (API + local D1/R2/Queue) on 8787.
    proxy: { '/api': 'http://localhost:8787' },
  },
})
