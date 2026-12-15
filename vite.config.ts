import tailwindcssPlugin from '@tailwindcss/vite'
import reactPlugin, { reactCompilerPreset } from '@vitejs/plugin-react'
import babelPlugin from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [
    tailwindcssPlugin(),
    reactPlugin(),
    babelPlugin({ presets: [reactCompilerPreset()] }),
  ],
})
