// =============================================================================
// PRUEBAS DE DOCUMENTOS - Sistema de Prácticas Profesionales UDLAP
//
// La página /dashboard/documentos muestra 12 documentos organizados en 4
// categorías:
//   - Registro Inicial (3 docs)
//   - Planeación (1 doc)
//   - Seguimiento (2 docs)
//   - Evaluación Final (3 docs)
//   - Recursos (3 docs)
//
// Cada documento tiene: nombre (h3), descripción (p), tipo badge, botones
// "Descargar" y "Vista Previa". El botón Descargar tiene un delay de 1500ms
// antes de mostrar el toast de éxito.
// =============================================================================

describe("Documentos - Sistema UDLAP", () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.login("/dashboard/documentos");
  });

  // ---------------------------------------------------------------------------
  // TEST 1: Los 12 documentos requeridos son visibles
  // ---------------------------------------------------------------------------
  it("debe mostrar los 12 documentos requeridos con nombre y opciones de descarga", () => {
    // Verificar el título de la sección
    cy.contains("Documentos y Formatos").should("be.visible");

    // Lista completa de los 12 documentos definidos en documents.tsx
    const documentosEsperados = [
      "Formato de Registro de Prácticas",
      "Carta de Presentación",
      "Formato de Aceptación de Empresa",
      "Plan de Trabajo",
      "Reporte Mensual de Actividades",
      "Control de Horas",
      "Evaluación del Supervisor",
      "Reporte Final de Prácticas",
      "Guía para Presentación Final",
      "Manual del Estudiante",
      "Rúbrica de Evaluación",
      "FAQ - Preguntas Frecuentes",
    ];

    documentosEsperados.forEach((nombreDoc) => {
      cy.contains(nombreDoc).should("be.visible");
    });

    // Verificar que hay exactamente 12 botones "Descargar"
    cy.contains("button", "Descargar").should("have.length", 12);

    // Verificar que hay exactamente 12 botones "Vista Previa"
    cy.contains("button", "Vista Previa").should("have.length", 12);
  });

  // ---------------------------------------------------------------------------
  // TEST 2: Documentos organizados por categorías
  // ---------------------------------------------------------------------------
  it("debe mostrar las 4 categorías con sus documentos correspondientes", () => {
    const categorias = [
      "Registro Inicial",
      "Planeación",
      "Seguimiento",
      "Evaluación Final",
      "Recursos",
    ];

    categorias.forEach((cat) => {
      cy.contains("h2", cat).should("be.visible");
    });

    // Verificar que "Registro Inicial" contiene sus 3 documentos específicos
    cy.contains("h2", "Registro Inicial")
      .parent()
      .within(() => {
        cy.contains("Formato de Registro de Prácticas").should("be.visible");
        cy.contains("Carta de Presentación").should("be.visible");
        cy.contains("Formato de Aceptación de Empresa").should("be.visible");
      });

    // Verificar que "Recursos" tiene sus 3 documentos
    cy.contains("h2", "Recursos")
      .parent()
      .within(() => {
        cy.contains("Manual del Estudiante").should("be.visible");
        cy.contains("Rúbrica de Evaluación").should("be.visible");
        cy.contains("FAQ - Preguntas Frecuentes").should("be.visible");
      });
  });

  // ---------------------------------------------------------------------------
  // TEST 3: Cada documento tiene nombre y botón de descarga
  // Verifica la estructura de una tarjeta de documento
  // ---------------------------------------------------------------------------
  it("debe mostrar nombre, descripción y botones en cada documento", () => {
    // Tomar el primer documento como muestra representativa
    cy.contains("Formato de Registro de Prácticas")
      .closest(".bg-white") // la Card
      .within(() => {
        // Tiene descripción
        cy.contains("Formulario oficial para registrar").should("be.visible");

        // Tiene badge de tipo
        cy.contains("PDF").should("be.visible");

        // Tiene información de tamaño y fecha
        cy.contains("245 KB").should("be.visible");
        cy.contains("Enero 2026").should("be.visible");

        // Tiene ambos botones de acción
        cy.contains("button", "Descargar").should("be.visible");
        cy.contains("button", "Vista Previa").should("be.visible");
      });
  });

  // ---------------------------------------------------------------------------
  // TEST 4: Descarga de documento - muestra toast de confirmación
  // El handler hace await de 1500ms antes de mostrar el toast
  // ---------------------------------------------------------------------------
  it("debe mostrar toast de éxito al hacer click en Descargar", () => {
    // Click en el primer botón Descargar
    cy.contains("button", "Descargar").first().click();

    // El toast aparece después del delay de 1500ms
    // Cypress espera automáticamente hasta defaultCommandTimeout (8s)
    cy.get("[data-sonner-toast]", { timeout: 5000 }).should("be.visible");
  });

  // ---------------------------------------------------------------------------
  // TEST 5: Vista previa - muestra toast informativo
  // ---------------------------------------------------------------------------
  it("debe mostrar toast informativo al hacer click en Vista Previa", () => {
    cy.contains("button", "Vista Previa").first().click();

    // Toast de "Abriendo vista previa" aparece después de 800ms
    cy.get("[data-sonner-toast]", { timeout: 4000 }).should("be.visible");
    cy.contains("Abriendo vista previa").should("be.visible");
  });

  // ---------------------------------------------------------------------------
  // TEST 6: La sección de ayuda está visible
  // ---------------------------------------------------------------------------
  it("debe mostrar la sección de ayuda con documentos", () => {
    cy.contains("¿Necesitas Ayuda con los Documentos?").should("be.visible");
    cy.contains("Tutoriales en Video").should("be.visible");
    cy.contains("Asesoría Personalizada").should("be.visible");
  });
});
