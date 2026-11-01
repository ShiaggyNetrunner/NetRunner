import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ],
  build: {
    rolldownOptions: {
      output: {
        // Librerías en archivos propios: cambian poco, así que el
        // navegador las reutiliza de su caché entre deploys (solo
        // se vuelve a descargar el código de la tienda).
        codeSplitting: {
          groups: [
            {
              name: 'vendor-react',
              test: /[\\/]node_modules[\\/](react|react-dom|scheduler|react-router|react-router-dom|cookie|set-cookie-parser)[\\/]/,
              priority: 30,
            },
            {
              name: 'vendor-supabase',
              test: /[\\/]node_modules[\\/](@supabase|tslib|iceberg-js)[\\/]/,
              priority: 20,
            },
          ],
        },
      },
    },
  },
})
