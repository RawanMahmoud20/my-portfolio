// help to write clean and reset setting vite => defineConfig
// to run vite in React   => @vitejs/plugin-react
//  to connect tailwindcss with vite => @tailwindcss/vite
// to use tailwindcss in vite => tailwindcss
// to use vite with react => vite
// to use vite with tailwindcss => tailwindcss
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  // configure vite to use react and tailwindcss plugins
  plugins: [react(), tailwindcss()],
})
