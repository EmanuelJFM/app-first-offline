---
description: Plantilla para la generación de pruebas unitarias robustas evaluando comportamiento de Signals, mockeando adaptadores y asegurando cobertura.
---

# Reglas para Testing Unitario en Angular

Cuando se solicite crear o completar pruebas unitarias (`.spec.ts`), el objetivo es probar comportamiento y lógica de negocio, no detalles de implementación del framework.

## 1. Configuración del Test

- Usa `TestBed` solo cuando sea estrictamente necesario (ej. para inyectar HttpClientTestingModule u otros módulos core). Para servicios puros, instancia la clase directamente pasando los mocks por el constructor.
- Mockea TODAS las dependencias externas (servicios, adaptadores) usando `createSpyObj` o equivalentes.

## 2. Testing de Signals y Componentes

- Valida los cambios de estado en las señales (`input`, `computed`).
- Prueba la emisión correcta de eventos en los `output()`.
- Verifica que el componente reacciona correctamente bajo `ChangeDetectionStrategy.OnPush` forzando la detección de cambios en el fixture cuando sea necesario.

## 3. Estructura de la Prueba

- Sigue el patrón AAA (Arrange, Act, Assert).
- Usa descripciones claras y semánticas en los bloques `describe` e `it` (ej. `it('should calculate final price when applying discount')`).
- No pruebes métodos privados directamente, prueba su efecto a través de la API pública de la clase.
