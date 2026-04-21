// =============================================================================
// PRUEBAS DE LOGIN - Sistema de Prácticas Profesionales UDLAP
//
// Comportamiento real de la app (importante leer antes de modificar):
//   - La ruta de login es "/" (raíz), NO "/login"
//   - App.tsx define: <Route path="/" element={<Login />} />
//   - El AuthProvider acepta CUALQUIER credencial no vacía en modo demo
//     (crea usuarios nuevos si el ID no existe en la BD mock)
//   - El único error de credenciales se dispara con strings vacíos o
//     solo espacios (trim() === "")
//   - El login tiene un delay simulado de red de 800ms
//   - Tras login exitoso, navega a /dashboard
// =============================================================================

describe("Login - Sistema UDLAP", () => {
  beforeEach(() => {
    // Limpiar cualquier sesión previa antes de cada test
    cy.clearLocalStorage();
    cy.visit("/");
  });

  // ---------------------------------------------------------------------------
  // TEST 1: Login exitoso con credenciales válidas
  // ---------------------------------------------------------------------------
  it("debe iniciar sesión con credenciales correctas y redirigir al dashboard", () => {
    // Verificar que la página de login cargó
    cy.contains("Iniciar Sesión").should("be.visible");
    cy.contains("Universidad de las Américas Puebla").should("be.visible");

    // Ingresar ID de estudiante
    cy.get("#studentId")
      .should("be.visible")
      .type("123456");

    // Ingresar contraseña
    cy.get("#password")
      .should("be.visible")
      .type("udlap123");

    // Verificar que el botón de submit está visible
    cy.get('button[type="submit"]')
      .should("be.visible")
      .contains("Iniciar Sesión")
      .click();

    // El botón debe mostrar "Iniciando sesión..." durante el delay de 800ms
    cy.get('button[type="submit"]').contains("Iniciando sesión...");

    // Esperar redirección al dashboard (URL debe cambiar)
    cy.url().should("include", "/dashboard", { timeout: 5000 });

    // El sidebar del dashboard debe ser visible
    cy.get("header").should("be.visible");
    cy.contains("Prácticas Profesionales").should("be.visible");

    // El ID del usuario debe aparecer en el header
    cy.contains("ID: 123456").should("be.visible");
  });

  // ---------------------------------------------------------------------------
  // TEST 2: Login con campos vacíos
  // Muestra "Por favor, completa todos los campos" sin llamar a la API
  // ---------------------------------------------------------------------------
  it("debe mostrar error cuando los campos están vacíos", () => {
    cy.contains("Iniciar Sesión").should("be.visible");

    // No llenamos ningún campo, solo hacemos click en el botón
    cy.get('button[type="submit"]').click();

    // Debe aparecer el mensaje de error inmediatamente (no hay delay de red)
    cy.contains("Por favor, completa todos los campos")
      .should("be.visible");

    // Debe seguir en la página de login
    cy.url().should("eq", Cypress.config("baseUrl") + "/");

    // Los campos deben seguir vacíos y habilitados
    cy.get("#studentId").should("have.value", "");
    cy.get("#password").should("have.value", "");
  });

  // ---------------------------------------------------------------------------
  // TEST 3: Login con solo ID vacío
  // ---------------------------------------------------------------------------
  it("debe mostrar error cuando solo se ingresa contraseña", () => {
    cy.get("#password").type("algunacontraseña");
    cy.get('button[type="submit"]').click();

    cy.contains("Por favor, completa todos los campos").should("be.visible");
    cy.url().should("eq", Cypress.config("baseUrl") + "/");
  });

  // ---------------------------------------------------------------------------
  // COMPORTAMIENTO EXTRA: Verificar visibilidad de contraseña
  // ---------------------------------------------------------------------------
  it("debe alternar la visibilidad de la contraseña", () => {
    cy.get("#password").type("micontraseña");

    // Por defecto la contraseña está oculta
    cy.get("#password").should("have.attr", "type", "password");

    // Click en el botón del ojo para mostrar
    cy.get('button[type="button"]').click();
    cy.get("#password").should("have.attr", "type", "text");

    // Click de nuevo para ocultar
    cy.get('button[type="button"]').click();
    cy.get("#password").should("have.attr", "type", "password");
  });

  // ---------------------------------------------------------------------------
  // COMPORTAMIENTO EXTRA: Usuario ya autenticado no puede acceder al login
  // ---------------------------------------------------------------------------
  it("debe redirigir al dashboard si el usuario ya está autenticado", () => {
    // Establecer sesión previa en localStorage
    window.localStorage.setItem(
      "udlap_auth_user",
      JSON.stringify({
        id: "1",
        studentId: "123456",
        name: "Juan Pérez García",
        email: "juan.perez@udlap.mx",
        career: "Ingeniería en Sistemas Computacionales",
        semester: 8,
        createdAt: "2024-01-01",
      })
    );

    cy.visit("/");
    cy.url().should("include", "/dashboard");
  });
});
