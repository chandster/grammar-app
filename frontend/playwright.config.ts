import path from 'path';
import { defineConfig } from "@playwright/test";
import dotenv from 'dotenv';
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, "../.env") });
const BASE_URL = process.env.WEB_APP_URL;
const PORT = Number(process.env.WEB_APP_PORT);

export default defineConfig({
  testDir: "./e2e",
  timeout: 30000,
  use: {
    baseURL: BASE_URL,
    headless: true,
  },
  webServer: {
    command: "npm run dev",
    port: PORT,
    reuseExistingServer: true,
    timeout: 30000,
  },
});
