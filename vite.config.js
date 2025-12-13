import { defineConfig } from "vite";

export default defineConfig({
    base: "/web-lobby/",
    build: {
        minify: "terser",
    }
})
