// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { defineConfig } from "@hey-api/openapi-ts";

export default defineConfig({
  input: "https://perps-api.vooi.io/swagger/json",
  output: "src/client",
  plugins: ["@hey-api/client-fetch"],
});
