// =============================================================================
// COMANDO PERSONALIZADO: cy.login()
// Establece la sesión autenticada directamente en localStorage para evitar
// pasar por el formulario de login en cada prueba (más rápido y confiable).
// El AuthProvider lee "udlap_auth_user" de localStorage al montar.
// =============================================================================

const MOCK_USER = {
  id: "1",
  studentId: "123456",
  name: "Juan Pérez García",
  email: "juan.perez@udlap.mx",
  career: "Ingeniería en Sistemas Computacionales",
  semester: 8,
  createdAt: "2024-01-01",
};

Cypress.Commands.add("login", (targetPath = "/dashboard") => {
  // Visitamos la ruta con el usuario ya en localStorage (onBeforeLoad corre
  // antes de que React monte, así el AuthProvider lo encuentra de inmediato).
  cy.visit(targetPath, {
    onBeforeLoad(win) {
      win.localStorage.setItem("udlap_auth_user", JSON.stringify(MOCK_USER));
    },
  });

  // Esperar a que la página cargue correctamente (sidebar visible)
  cy.get("header").should("be.visible");
});

// Limpia la sesión (útil para tests de logout o flujos de auth)
Cypress.Commands.add("logout", () => {
  cy.window().then((win) => {
    win.localStorage.removeItem("udlap_auth_user");
  });
});
