import fs from 'node:fs';
import inertia from '@inertiajs/vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

/**
 * Write the dev server URL to `public/hot` while `vite` is running, so the
 * Rust server knows to load assets (and SSR) from the dev server instead of
 * the build manifest. This mirrors laravel-vite-plugin's hot file.
 */
function hotFile(path = 'public/hot'): Plugin {
    const clean = () => fs.rmSync(path, { force: true });

    return {
        name: 'rust-inertia:hot-file',
        apply: 'serve',
        configureServer(server) {
            server.httpServer?.once('listening', () => {
                const url = server.resolvedUrls?.local[0] ?? 'http://localhost:5173/';
                fs.writeFileSync(path, new URL(url).origin);
            });

            process.on('exit', clean);
            process.on('SIGINT', () => process.exit());
            process.on('SIGTERM', () => process.exit());
            process.on('SIGHUP', () => process.exit());
        },
    };
}

export default defineConfig(({ command, isSsrBuild }) => ({
    // Built client assets are served by the Rust app from /build.
    base: command === 'build' && !isSsrBuild ? '/build/' : '/',
    // The Rust server serves `public/` itself.
    publicDir: false,
    plugins: [hotFile(), inertia(), react(), tailwindcss()],
    resolve: {
        alias: { '@': '/resources/js' },
    },
    build: isSsrBuild
        ? { outDir: 'bootstrap/ssr' }
        : {
              outDir: 'public/build',
              emptyOutDir: true,
              manifest: true,
              rollupOptions: { input: 'resources/js/app.tsx' },
          },
    server: {
        host: 'localhost',
        port: 5173,
        strictPort: true,
        origin: 'http://localhost:5173',
        cors: true,
    },
}));
