import {defineConfig} from 'vite';import react from '@vitejs/plugin-react';
// export default defineConfig({plugins:[react()],base:'./'});
export default defineConfig({
  plugins: [react()], // keep whatever plugins you already have here
  base: '/Portfolio_new/',
})