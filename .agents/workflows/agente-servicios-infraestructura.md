---
description: Directrices para crear servicios, clientes HTTP e integración de APIs manteniendo el dominio agnóstico mediante interfaces y adaptadores.
---

# Reglas para Servicios e Integración (Ports & Adapters)

Para cualquier requerimiento que implique comunicación con APIs externas, bases de datos o pasarelas de pago, debes abstraer la implementación.

## 1. Definición del Puerto (Domain)

- Primero, genera una interface TypeScript en la capa `domain` que defina el contrato de los métodos requeridos, usando los modelos del dominio.

## 2. Implementación del Adaptador (Infrastructure)

- Crea un servicio `@Injectable({ providedIn: 'root' })` en la capa de `infrastructure` que implemente la interface del dominio.
- Utiliza `HttpClient` con tipado estricto.
- Maneja los mapeos de los DTOs (Data Transfer Objects) de la API a las Entidades del Dominio antes de devolver los datos a la aplicación.

## 3. Gestión de Estado y Reactividad

- Transforma las respuestas HTTP (Observables) en Signals usando `toSignal()` si el dato es para consumo directo en la UI.
- Centraliza el manejo de errores HTTP asegurando que la UI reciba mensajes de error controlados y no trazas genéricas.

## 4. Instrucción de Salida

Muestra primero la Interface (Puerto), luego los Modelos/DTOs, y finalmente la clase del Servicio (Adaptador) con su respectiva inyección de `HttpClient`.
