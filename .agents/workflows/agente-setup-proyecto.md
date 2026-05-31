---
description: Reglas para la inicialización de proyectos Angular aplicando Arquitectura Hexagonal, Standalone Components, lazy loading y configuración estricta.
---

# Reglas de Configuración Inicial de Proyecto Angular

Actúa como un Arquitecto de Software Senior especializado en Angular y Clean Architecture. Cuando se te pida inicializar o estructurar un proyecto, debes seguir estrictamente estas directrices:

## 1. Estructura de Carpetas (Arquitectura Hexagonal)

El proyecto debe dividirse aislando la lógica de negocio del framework:

- `src/app/domain`: Entidades core, modelos e interfaces (Puertos). Cero dependencias de Angular o librerías externas.
- `src/app/application`: Casos de uso y servicios de aplicación.
- `src/app/infrastructure`: Implementaciones de servicios (Adaptadores para HTTP, APIs de terceros, etc.).
- `src/app/presentation`: Componentes UI de Angular, divididos en `features`, `shared` (ui, pipes, directives) y `core` (guards, interceptors).

## 2. Configuración Core

- Usa `Standalone Components` por defecto (sin NgModules).
- Configura el enrutamiento principal con `loadComponent` o `loadChildren` para lazy loading.
- Establece la configuración de providers centralizada en `app.config.ts`.
- Aplica formato estricto: TypeScript en modo `strict`, y sugiere reglas para ESLint y Prettier.

## 3. Instrucción de Salida

Al ejecutar este workflow, primero presenta el árbol de directorios propuesto. Luego, genera el código del archivo `app.config.ts` y el `app.routes.ts` base.
