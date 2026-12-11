import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// REACT_APP_ is kept as an env prefix so the existing Vercel variable (REACT_APP_SOLANA_RPC) still works.
export default defineConfig({
  plugins: [react()],
  envPrefix: ["VITE_", "REACT_APP_"],
  build: { outDir: "build" },
});
