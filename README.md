# Sistema de Registro para Prácticas Profesionales UDLAP

## Descripción
Este proyecto consiste en el desarrollo de una aplicación web orientada a mejorar la experiencia de los estudiantes de la UDLAP en el proceso de prácticas profesionales.

Actualmente, este proceso implica múltiples fuentes de información, lo que genera confusión y pérdida de tiempo. Este sistema centraliza la información clave, permitiendo al usuario consultar la guía del proceso, buscar empresas disponibles, acceder a documentos y obtener soporte desde una sola plataforma.

---

## Contexto del proyecto
El sistema fue desarrollado como parte de un proyecto académico utilizando la metodología SCRUM, organizando el trabajo en sprints iterativos.

Durante el desarrollo:
- Se priorizó la experiencia del usuario (UX)
- Se trabajó con datos simulados (mock database)
- Se implementaron pruebas automatizadas desde etapas tempranas
- Se documentaron decisiones técnicas y funcionales por sprint

---

## Objetivo
Facilitar el proceso de prácticas profesionales mediante una interfaz clara, accesible y centralizada, reduciendo el tiempo que el estudiante invierte en encontrar información y completar sus trámites.

---

## Tecnologías utilizadas
- React + Vite (frontend)
- Tailwind CSS (estilos)
- React Router (navegación)
- Context API (gestión de estado)
- Cypress (pruebas automatizadas)
- GitHub (control de versiones)

---

## Funcionalidades principales
- Autenticación de usuario (login con datos mock)
- Navegación protegida por rutas
- Guía del proceso de prácticas (pasos estructurados)
- Búsqueda y filtrado de empresas
- Visualización y descarga de documentos
- Sección de soporte y preguntas frecuentes (FAQ)
- Pruebas automatizadas para validación de funcionalidades clave

---

## Proceso de desarrollo
El sistema ha sido construido de manera incremental:

### Sprint 1
- Implementación de login y estructura base
- Integración de rutas protegidas
- Primeras funcionalidades del sistema

### Sprint 2
- Implementación completa de búsqueda de empresas
- Integración de módulo de soporte
- Introducción de pruebas automatizadas con Cypress
- Base de documentación y arquitectura del sistema

---

## Estructura del proyecto
/src 
    /components 
    /pages 
    /context 
    /data 
    /routes 
/tests 
/docs


---

## Instalación
Para ejecutar el proyecto de manera local, consultar:
manual-instalacion.md

---

## Uso del sistema
Para conocer cómo interactuar con la plataforma:
manual-usuario.md

---

## Estado actual
El proyecto se encuentra en desarrollo activo.  
Algunas funcionalidades pueden estar en proceso de mejora o validación mediante pruebas.

---

## Equipo de desarrollo
- José Miguel Ruiz Márquez
- Ricardo Villalobos Castillo
- Brandon Yahir Castro Ramos
- Isabela Constantino Aguilar

---

## Notas
Este sistema utiliza una base de datos simulada para permitir el desarrollo paralelo del frontend mientras se define la integración con backend real.

