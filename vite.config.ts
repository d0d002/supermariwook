import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // [중요] 저장소 이름과 똑같아야 합니다.
  base: "/supermariwook/",
});