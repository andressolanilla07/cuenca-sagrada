import { defineConfig } from 'astro/config';

const githubPages = process.env.DEPLOY_TARGET === 'github-pages';

export default defineConfig({
  ...(githubPages ? { site: 'https://andressolanilla07.github.io' } : {}),
  base: githubPages ? '/cuenca-sagrada/' : '/',
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  build: { inlineStylesheets: 'never' },
});
