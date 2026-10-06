import fs from 'node:fs';
import inertia from '@inertiajs/vite';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

// Publish the dev server URL so Rust can find its assets and SSR endpoint.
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
        // The app writes to storage/ and Cargo to target/: neither is a change to the frontend.
        watch: { ignored: ['**/storage/**', '**/target/**'] },
    },
}));
