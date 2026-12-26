import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, Plugin} from 'vite';
import {GoogleGenAI} from '@google/genai';
import {VitePWA} from 'vite-plugin-pwa';

function geminiApiPlugin(): Plugin {
  return {
    name: 'gemini-api-middleware',
    configureServer(server) {
      server.middlewares.use('/api/generate', async (req, res) => {
        if (req.method !== 'POST') {
          res.statusCode = 405;
          res.end(JSON.stringify({ error: 'Method Not Allowed' }));
          return;
        }

        let body = '';
        req.on('data', chunk => {
          body += chunk.toString();
        });

        req.on('end', async () => {
          try {
            const data = JSON.parse(body || '{}');
            const { model = 'gemini-3.6-flash', prompt, systemInstruction, temperature = 0.7, image } = data;

            if (!prompt && !image) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Prompt or image is required' }));
              return;
            }

            const apiKey = process.env.GEMINI_API_KEY;
            if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
              res.statusCode = 200;
              res.setHeader('Content-Type', 'application/json');
              res.end(
                JSON.stringify({
                  text: `[Note: Local Mode] Configure GEMINI_API_KEY in Secrets for live Gemini model generation.\n\nOutput for prompt: "${prompt}"`,
                  fallback: true,
                })
              );
              return;
            }

            const ai = new GoogleGenAI({
              apiKey,
              httpOptions: {
                headers: {
                  'User-Agent': 'aistudio-build',
                },
              },
            });

            let contentsPayload: any;

            if (image && image.base64) {
              const cleanBase64 = image.base64.replace(/^data:image\/\w+;base64,/, '');
              contentsPayload = {
                parts: [
                  {
                    inlineData: {
                      mimeType: image.mimeType || 'image/png',
                      data: cleanBase64,
                    },
                  },
                  {
                    text: prompt || 'Analyze this image in detail.',
                  },
                ],
              };
            } else {
              contentsPayload = prompt;
            }

            const configObj: any = {
              temperature: Number(temperature),
            };

            if (systemInstruction) {
              configObj.systemInstruction = systemInstruction;
            }

            const response = await ai.models.generateContent({
              model,
              contents: contentsPayload,
              config: configObj,
            });

            res.statusCode = 200;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ text: response.text || '' }));
          } catch (err: any) {
            console.error('Gemini API Error:', err);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: err.message || 'Internal Server Error' }));
          }
        });
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      geminiApiPlugin(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [
          'apple-touch-icon.png',
          'ilearnit-santa-emblem.jpg',
          'ilearnit-santa-logo.jpg',
          'assets/aistudio/JSS2_Mathematics_Second_Term_Notes_and_Questions_450ed564.md',
        ],
        manifest: {
          id: '/',
          name: 'iLearnit-365 Digital Academy',
          short_name: 'iLearnit-365',
          description:
            'Nigerian NERDC JSS1-3 & JAMB UTME (2000-2025) learning studio, TestDriller CBT engine, and offline-capable portals for registered students, teachers, and parents.',
          start_url: '/',
          scope: '/',
          display: 'standalone',
          orientation: 'any',
          theme_color: '#0B1D3A',
          background_color: '#0B1D3A',
          icons: [
            {
              src: 'pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
            },
            {
              src: 'pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
            },
            {
              src: 'pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,jpg,jpeg,svg,woff,woff2,md}'],
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [
            /^\/api\//,
            /^\/ws\//,
            /^\/admin(?:\/|$)/,
            /^\/classroom(?:\/|$)/,
            /^\/secure-console\//,
            /^\/[a-z0-9][a-z0-9-]{2,38}[a-z0-9]\/[A-Za-z0-9_-]{12,}(?:\/|$)/,
          ],
          cleanupOutdatedCaches: true,
          runtimeCaching: [
            {
              urlPattern: /^https:\/\/fonts\.(?:googleapis|gstatic)\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'module',
        },
      }),
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom'],
            'icons-vendor': ['lucide-react'],
            'charts-vendor': ['recharts'],
          },
        },
      },
    },
    server: {
      hmr: false,
      ws: false as const,
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
