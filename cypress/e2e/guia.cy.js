// =============================================================================
// PRUEBAS DE GUÍA PASO A PASO - Sistema de Prácticas Profesionales UDLAP
//
// La guía tiene DOS vistas:
//   1. "Guía rápida" (8 pasos) - vista por defecto al cargar /dashboard/guia
//   2. "Proceso UDLAP" (9 etapas) - vista alternativa
//
// Cada paso tiene: id="step-{n}", h2 con el título, p con la descripción
// El progreso del paso actual se guarda en localStorage: "guide-current-step"
// La vista activa se guarda en localStorage: "guideView"
// =============================================================================

describe("Guía Paso a Paso - Sistema UDLAP", () => {
  beforeEach(() => {
    // Limpiar cualquier estado previo de la guía para tests determinísticos
    cy.clearLocalStorage();
    // Iniciar sesión y navegar directamente a la guía
    cy.login("/dashboard/guia");
  });

  // ---------------------------------------------------------------------------
  // TEST 1: Carga correcta de la guía con todos los pasos
  // ---------------------------------------------------------------------------
  it("debe mostrar los 8 pasos de la guía rápida con título y descripción", () => {
    // Verificar que el título principal de la sección existe
    cy.contains("Guía Paso a Paso").should("be.visible");

    // Verificar que la vista de guía rápida está activa por defecto
    cy.contains("Guía rápida (8 pasos)").should("be.visible");

    // Verificar los 8 pasos exactos definidos en guide.tsx
    const pasos = [
      {
        titulo: "Verificar Requisitos",
        descripcion: "Asegúrate de cumplir con todos los requisitos académicos",
      },
      {
        titulo: "Seleccionar Empresa",
        descripcion: "Elige entre las empresas disponibles o propón una externa",
      },
      {
        titulo: "Reunión con Coordinador",
        descripcion: "Agenda una cita con el coordinador de prácticas",
      },
      {
        titulo: "Completar Documentación",
        descripcion: "Llena y entrega todos los formatos requeridos",
      },
      {
        titulo: "Recibir Aprobación Oficial",
        descripcion: "Espera la aprobación final de la coordinación",
      },
      {
        titulo: "Iniciar Práctica Profesional",
        descripcion: "Comienza tu experiencia en la empresa",
      },
      {
        titulo: "Entregas y Seguimiento",
        descripcion: "Cumple con los reportes mensuales y evaluaciones",
      },
      {
        titulo: "Finalización y Presentación",
        descripcion: "Completa tu práctica y presenta resultados",
      },
    ];

    pasos.forEach((paso) => {
      cy.contains(paso.titulo).should("be.visible");
      cy.contains(paso.descripcion).should("be.visible");
    });

    // Verificar que hay exactamente 8 contenedores de paso
    // Cada paso tiene id="step-{n}"
    cy.get('[id^="step-"]').should("have.length", 8);
  });

  // ---------------------------------------------------------------------------
  // TEST 2: Navegación entre pasos y guardado de progreso en localStorage
  // ---------------------------------------------------------------------------
  it("debe navegar al siguiente paso y guardar el progreso en localStorage", () => {
    // El paso 1 debe estar activo al entrar (ring-2 ring-primary en el paso activo)
    cy.get("#step-1").should("have.class", "ring-2");

    // Verificar que el paso 1 muestra sus detalles (está expandido por defecto)
    cy.get("#step-1").within(() => {
      cy.contains("Detalles del paso:").should("be.visible");
      cy.contains("Siguiente Paso").should("be.visible");
    });

    // El progreso inicial debe mostrar "Paso actual: 1/8"
    cy.contains("1/8").should("be.visible");

    // Avanzar al siguiente paso
    cy.get("#step-1").within(() => {
      cy.contains("Siguiente Paso").click();
    });

    // Verificar que el paso 2 ahora está activo
    cy.get("#step-2").should("have.class", "ring-2");
    cy.contains("2/8").should("be.visible");

    // Verificar que localStorage guardó el progreso
    cy.window().then((win) => {
      const saved = win.localStorage.getItem("guide-current-step");
      expect(saved).to.equal("2");
    });

    // El paso 1 debe mostrar checkmark de completado
    cy.get("#step-1").within(() => {
      cy.contains("Completado").should("be.visible");
    });
  });

  // ---------------------------------------------------------------------------
  // TEST 3: El progreso persiste al recargar la página
  // ---------------------------------------------------------------------------
  it("debe restaurar el progreso guardado al recargar la página", () => {
    // Navegar a paso 3 directamente via localStorage antes de visitar
    cy.login("/dashboard/guia");

    // Avanzar dos veces para llegar al paso 3
    cy.get("#step-1").within(() => {
      cy.contains("Siguiente Paso").click();
    });
    cy.get("#step-2").should("have.class", "ring-2");
    cy.get("#step-2").within(() => {
      cy.contains("Siguiente Paso").click();
    });

    // Verificar paso 3 activo
    cy.get("#step-3").should("have.class", "ring-2");
    cy.window().then((win) => {
      expect(win.localStorage.getItem("guide-current-step")).to.equal("3");
    });

    // Recargar la página (sin borrar localStorage)
    cy.reload();
    cy.get("header").should("be.visible");

    // El paso 3 debe seguir activo
    cy.get("#step-3").should("have.class", "ring-2");
    cy.contains("3/8").should("be.visible");
  });

  // ---------------------------------------------------------------------------
  // TEST 4: Cambiar entre vistas (Guía rápida vs Proceso UDLAP)
  // ---------------------------------------------------------------------------
  it("debe cambiar a la vista de Proceso UDLAP y guardar la preferencia", () => {
    // Click en la pestaña de Proceso UDLAP
    cy.contains("Proceso UDLAP (etapas)").click();

    // La vista de UDLAP debe mostrar las 9 etapas
    cy.contains("Etapas del proceso").should("be.visible");

    // Verificar que las primeras etapas son visibles
    cy.contains("Acceso y requisitos").should("be.visible");
    cy.contains("Registro").should("be.visible");

    // La vista guardada debe ser "udlap"
    cy.window().then((win) => {
      expect(win.localStorage.getItem("guideView")).to.equal("udlap");
    });

    // Regresar a guía rápida
    cy.contains("Guía rápida (8 pasos)").click();
    cy.get('[id^="step-"]').should("have.length", 8);

    cy.window().then((win) => {
      expect(win.localStorage.getItem("guideView")).to.equal("quick");
    });
  });
});
