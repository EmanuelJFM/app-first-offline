---
description: Estándares para generar componentes de presentación y contenedores en Angular, forzando el uso de Signals y ChangeDetectionStrategy.OnPush.
---

# Reglas para Generación de Componentes Angular

Al crear nuevos componentes UI, debes respetar la separación entre "Smart Components" (Contenedores) y "Dumb Components" (Presentacionales).

## 1. Convenciones Base

- Todos los componentes deben ser `standalone: true`.
- Aplica SIEMPRE `ChangeDetectionStrategy.OnPush`.
- Usa selectores con prefijo claro, ejemplo: `app-feature-name`.

## 2. Componentes Presentacionales (UI Pura)

- No inyectan servicios de infraestructura ni lógica de negocio compleja.
- Reciben datos EXCLUSIVAMENTE a través de Signals usando `input()` o `input.required()`.
- Emiten eventos EXCLUSIVAMENTE usando `output()`.
- Estilos encapsulados con SCSS, usando convención de nombres BEM o utilidades CSS minimalistas.

## 3. Componentes Contenedores (Smart)

- Inyectan servicios de la capa de `application` o `infrastructure`.
- Conectan los flujos de datos asíncronos a la vista.
- Derivan estado usando `computed()` y exponen los datos limpios a los componentes presentacionales hijos.

## 4. Instrucción de Salida

Genera el archivo `.ts`, el `.html` (usando control flow moderno `@if`, `@for`) y un `.scss` base estructural. No utilices RxJS `BehaviorSubject` para el estado de la vista si puede resolverse con Signals.
