// Importa los comandos personalizados (cy.login, cy.logout)
import "./commands";

// Suprime errores de consola no críticos que React puede lanzar en tests
// (por ejemplo, el "ResizeObserver loop limit exceeded" de algunos browsers)
Cypress.on("uncaught:exception", (err) => {
  if (
    err.message.includes("ResizeObserver loop") ||
    err.message.includes("Non-Error promise rejection")
  ) {
    return false; // Impide que Cypress falle el test por este error
  }
});
