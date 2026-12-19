const { defineConfig } = require("@playwright/test");
module.exports = defineConfig({
  testMatch: "**/tests/*.spec.cjs",
  timeout: 15000,
  use: { baseURL: "http://127.0.0.1:4173", locale: "de-DE" },
  webServer: {
    command: "npm start",
    url: "http://127.0.0.1:4173",
    reuseExistingServer: true,
  },
  projects: [
    { name: "Desktop", use: { viewport: { width: 1366, height: 950 } } },
    { name: "Handy", use: { viewport: { width: 390, height: 844 } } },
  ],
});
