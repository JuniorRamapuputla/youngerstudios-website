// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  vite: { build: { assetsInlineLimit: 0 } }, 
  site: "https://youngerstudios.youngerstudios.workers.dev",  // change to .com later // never inline → CSP stays strict
  image: {domains:["i.ytimg.com"]}
});

