import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// `registry.json?catalog` is the registry without the AI prompts. They are most of
// the file and only matter once someone opens or copies one.
const catalogIndex: Plugin = {
  name: 'catalog-index',
  enforce: 'pre',
  transform(code, id) {
    if (!id.endsWith('/registry.json?catalog')) return
    const entries = JSON.stringify(JSON.parse(code), (key, value) => (key === 'aiPrompt' ? undefined : value))
    return { code: 'export default ' + entries, moduleType: 'js' }
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [catalogIndex, react(), tailwindcss()],
})
