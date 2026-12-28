import { defineConfig, type Plugin } from 'vite';

const BUILD_VERSION = new Date().toISOString().replace(/[-:T]/g, '').slice(0, 14);

function versionJsonPlugin(): Plugin {
  const payload = JSON.stringify({ version: BUILD_VERSION });
  return {
    name: 'emit-version-json',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: payload,
      });
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const path = (req.url ?? '').split('?')[0];
        if (path === '/version.json' || path.endsWith('/version.json')) {
          res.setHeader('Content-Type', 'application/json');
          res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
          res.end(payload);
          return;
        }
        next();
      });
    },
  };
}

export default defineConfig({
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(BUILD_VERSION),
  },
  plugins: [versionJsonPlugin()],
  build: {
    target: 'esnext',
  },
});
