import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // A API só aceita chamadas desta porta (veja o CORS no Program.cs)
  server: { port: 5173, strictPort: true },
});
