import { defineConfig, loadEnv } from 'vite';  
import react from "@vitejs/plugin-react-swc";

// https://vite.dev/config/
export default defineConfig(({mode}) => { 
  const env = loadEnv(mode, process.cwd());

  const API_URL = env.VITE_APP_URL;
  const PORT = env.VITE_PORT;

  return {
    plugins: [react()],
    css: {
      preprocessorOptions: {
        scss: {
          api: "modern", // or "modern"
        },
      },
    },
    server: {
      port: parseInt(PORT, 10) || 3000,
      host: API_URL
    },
  };
});
