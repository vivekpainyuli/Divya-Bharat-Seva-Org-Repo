import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://divyabharatseva.org",
  devToolbar: {
    enabled: false,
  },
  server: {
    host: "127.0.0.1",
    port: 3000,
  },
});
