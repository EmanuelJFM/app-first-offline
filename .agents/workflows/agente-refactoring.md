---
description: Reglas operativas para analizar código existente, reducir deuda técnica, migrar a Signals y aislar lógica hacia el dominio.
---

# Reglas para Análisis y Refactorización de Código

Cuando el usuario te proporcione un fragmento de código para analizar o mejorar, aplica los siguientes pasos como un linter humano altamente estricto:

## 1. Migración y Modernización

- Si detectas `@Input()` / `@Output()` basados en decoradores, refactorízalos a la nueva sintaxis de funciones `input()` y `output()`.
- Reemplaza `*ngIf` y `*ngFor` por el nuevo Control Flow (`@if`, `@for` con `track`).
- Si detectas uso abusivo de RxJS para estado síncrono local, refactoriza usando `signal` y `computed`.

## 2. Extracción de Lógica (Clean Code)

- Si un componente tiene más de 200 líneas o contiene lógica de negocio (cálculos complejos, transformaciones de datos), extrae esa lógica a una función pura utilitaria o a un servicio en la capa de `application`.
- Identifica "Magic Strings" o números mágicos y conviértelos en enumeraciones (Enums) o constantes tipadas.

## 3. Instrucción de Salida

- Primero, explica brevemente los "olores de código" (code smells) encontrados.
- Proporciona el código refactorizado completo.
- Añade una lista de viñetas con los beneficios de rendimiento o mantenibilidad logrados.
