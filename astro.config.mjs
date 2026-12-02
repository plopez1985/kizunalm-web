// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://kizunalm-web.vercel.app',
  output: 'static',
  build: {
    inlineStylesheets: 'always',
  },
});