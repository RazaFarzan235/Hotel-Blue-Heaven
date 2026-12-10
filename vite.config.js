import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// When built inside GitHub Actions, the site is served from
// https://razafarzan235.github.io/Hotel-Blue-Heaven/ so assets need that base path.
const repoName = 'Hotel-Blue-Heaven';
const base = process.env.GITHUB_ACTIONS ? `/${repoName}/` : '/';

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
});
