# Pruebas Automatizadas con Cypress
## Sistema de Prácticas Profesionales UDLAP

---

## Instalación de dependencias

```bash
npm install
```

Cypress ya está incluido como dependencia de desarrollo en `package.json`.

---

## Cómo correr las pruebas

### Modo interactivo (navegador abierto, ideal para desarrollo)

Asegúrate de que el servidor de desarrollo esté corriendo en otra terminal:

```bash
# Terminal 1: servidor de desarrollo
npm run dev

# Terminal 2: abrir Cypress
npm run cypress:open
```

En la interfaz de Cypress, selecciona **E2E Testing** → elige el navegador → selecciona un archivo `.cy.js` para ejecutarlo.

### Modo headless (CI / automatizado)

```bash
# En una terminal, con el servidor ya corriendo:
npm run cypress:run
```

O en un solo comando (requiere `concurrently` o similar):

```bash
npm run dev &
sleep 3 && npm run cypress:run
```

---

## Estructura de archivos

```
cypress/
├── e2e/
│   ├── login.cy.js         # Pruebas del formulario de login
│   ├── guia.cy.js          # Pruebas de la guía paso a paso
│   └── documentos.cy.js    # Pruebas de la sección de documentos
├── support/
│   ├── commands.js         # Comandos personalizados (cy.login)
│   └── e2e.js              # Configuración global de E2E
└── fixtures/               # (vacío, para datos de prueba futuros)
cypress.config.js           # Configuración principal de Cypress
```

---

## Qué prueba cada archivo

### `login.cy.js` — Autenticación

| Test | Qué verifica |
|------|-------------|
| Login exitoso | Credenciales válidas → redirige a `/dashboard`, muestra ID del usuario en header |
| Campos vacíos | Sin ingresar datos → muestra "Por favor, completa todos los campos" |
| Solo contraseña | Sin ID → mismo error de campos vacíos |
| Toggle de contraseña | Botón del ojo alterna `type="password"` ↔ `type="text"` |
| Usuario ya autenticado | Si hay sesión en localStorage → redirige automáticamente al dashboard |

> **Nota importante sobre credenciales:** La app funciona en modo demo. El `AuthProvider` acepta **cualquier credencial no vacía** (crea un usuario nuevo si el ID no existe). Para disparar el error de autenticación se requieren valores vacíos o solo espacios.

### `guia.cy.js` — Guía Paso a Paso

| Test | Qué verifica |
|------|-------------|
| Carga de los 8 pasos | Todos los pasos tienen título y descripción visibles |
| Navegación entre pasos | Click en "Siguiente Paso" avanza el indicador y guarda en localStorage |
| Persistencia de progreso | Al recargar la página, el paso guardado en localStorage se restaura |
| Cambio de vista | Cambiar entre "Guía rápida" y "Proceso UDLAP" actualiza el contenido y localStorage |

### `documentos.cy.js` — Documentos y Formatos

| Test | Qué verifica |
|------|-------------|
| 12 documentos visibles | Todos los documentos están en pantalla con sus botones |
| Categorías organizadas | Las 5 categorías con sus documentos correspondientes |
| Estructura de tarjeta | Nombre, descripción, tipo, tamaño y botones en cada documento |
| Toast de descarga | Click en "Descargar" → toast de confirmación después de 1.5s |
| Toast de vista previa | Click en "Vista Previa" → toast informativo |
| Sección de ayuda | "¿Necesitas Ayuda?" con tutoriales y contacto visible |

---

## Comando personalizado: `cy.login()`

Definido en `cypress/support/commands.js`. Establece la sesión de usuario directamente en `localStorage` antes de que React monte, evitando el flujo completo del formulario de login.

```javascript
// Uso en tus pruebas:
beforeEach(() => {
  cy.clearLocalStorage();
  cy.login("/dashboard/documentos"); // navega autenticado a la ruta deseada
});
```

**Por qué no usamos el formulario de login en cada test:**
- El formulario tiene un delay simulado de 800ms
- El comando `cy.login()` es 5-10x más rápido y no depende del estado de la UI de login
- Las pruebas de login están aisladas en `login.cy.js`

---

## Comportamiento real de la app (vs. lo documentado)

| Aspecto | Comportamiento real |
|---------|-------------------|
| Ruta de login | `/` (raíz), no `/login` |
| Rutas protegidas | `/dashboard`, `/dashboard/guia`, `/dashboard/documentos` |
| Credenciales "incorrectas" | No existen en modo demo — cualquier string no vacío funciona |
| Redirección sin auth | `/` (login) |
| Redirección tras login | `/dashboard` |

---

---

## Ejecución en CI / GitHub Actions

El repositorio incluye `.github/workflows/cypress.yml` que corre las 3 suites automáticamente en cada push a `main` o pull request. El workflow:

1. Instala dependencias con `npm ci`
2. Levanta el servidor Vite en background
3. Espera a que el puerto 5173 esté listo (`wait-on`)
4. Ejecuta las 3 suites en Chrome headless (Ubuntu)
5. Sube screenshots si algún test falla

---

## Nota sobre macOS Tahoe (Darwin 25.x)

Si tu macOS es una versión beta (Darwin 25.x / macOS Tahoe), el binario de Electron de Cypress **no puede lanzarse desde terminal** debido a cambios en el sandbox del sistema. En ese caso:

- `npm run cypress:open` → abre la interfaz gráfica de Cypress (debería funcionar)
- `npm run cypress:run` → usa la integración de GitHub Actions (Ubuntu) para headless

Los tests están correctamente escritos y **pasan en Linux** (CI). El problema es exclusivo de macOS Tahoe beta.

---

## Configuración de Cypress (`cypress.config.js`)

```javascript
{
  baseUrl: "http://localhost:5173",      // servidor de Vite
  defaultCommandTimeout: 8000,           // delay de red simulado (800ms) + margen
  pageLoadTimeout: 15000,                // para páginas con múltiples requests
  viewportWidth: 1280,
  viewportHeight: 720,
}
```
