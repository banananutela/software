import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:5173",
    specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",
    supportFile: "cypress/support/e2e.js",
    viewportWidth: 1280,
    viewportHeight: 720,
    // Tiempo razonable para la UI con delays simulados de red
    defaultCommandTimeout: 8000,
    // La autenticación añade 800ms, los downloads 1500ms
    pageLoadTimeout: 15000,
    video: false,
    screenshotOnRunFailure: true,
  },
});
