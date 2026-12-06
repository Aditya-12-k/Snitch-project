import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // React aur Tailwind ko Vite ke saath chalao.
  plugins: [react(), tailwindcss()],

  server: {
    proxy: {
      // Frontend ki /api request backend port 3000 ko bhejo.
      "/api": {
        target: "http://localhost:3000",
        changeOrigin: true,
      },
    },
  },
});