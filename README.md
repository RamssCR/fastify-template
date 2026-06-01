# Demo Fastify: Servicio Web de Productos

Este proyecto es una demostración de un servicio web de productos utilizando Fastify, un framework web
rápido y eficiente para Node.js. El servicio proporciona una API RESTful para gestionar
productos, incluyendo operaciones CRUD.

## Index
- [Instalación](#instalación)
- [Endpoints](#endpoints)
- [vs. Express](#vs-express)
- [Pruebas](#pruebas)

## Instalación

1. Clona el repositorio:

```bash
git clone [URL_DEL_REPOSITORIO] demo-fastify # Reemplaza el nombre base del proyecto (fastify-template)
cd demo-fastify

# Cambia a la rama de la demo
git switch feat/demo
```

2. Instala las dependencias:

```bash
npm install
```

3. Agrega un archivo `.env` en la raíz del proyecto. Puedes usar el archivo `.env.example` como plantilla:

```bash
cp .env.example .env
```

4. Ejecuta las migraciones para configurar la base de datos:

```bash
npm run migration:run
```

5. Inicia el servidor:

```bash
npm run dev
```

## Endpoints

- `GET /health`: Verifica el estado del servicio.

> [!NOTE]
> Asumiendo que los siguientes endpoints llevan el prefijo `/api/v1`...

- `GET /products`: Obtiene una lista de todos los productos paginados (`page&limit`).
- `GET /products/:id`: Obtiene un producto por su ID (UUID).
- `POST /products`: Crea un nuevo producto.
- `PATCH /products/:id/supply`: Actualiza el inventario de un producto existente por su ID.
- `DELETE /products/:id`: Elimina un producto por su ID.

Puedes crear un producto utilizando el siguiente formato JSON para crear un nuevo producto:

```json
{
  "name": "Sony PlayStation 3",
  "stock": 100,
  "categories": ["Gaming Consoles"]
}
```

## vs. Express

### Configuración
Aunque ambos igualmente deben configurarse desde cero, Fastify permite una configuración más rápida y sencilla, dado
que la mayoría de las funcionalidades que un backend moderno implementa vienen dentro del ecosistema de plugins de Fastify.

Express, por otro lado, requiere que el desarrollador configure manualmente algunas de estas funcionalidades, es un rito de
iniciación cada que un nuevo proyecto se crea, lo que puede resultar tedioso y propenso a errores.

Dos puntos que ponen a Fastify por encima de Express son que el parseo de JSON viene por defecto y que, a diferencia de Express,
no hay que instalar los tipos de TypeScript por separado.

### Plugins
Aunque Express tiene librerías de terceros funcionales (`cors`, `morgan`, `helmet`, etc.), actualmente, muchos de ellos no están
siendo mantenidos, lo que puede resultar en problemas de seguridad a largo plazo, lo que puede llevar a integrar soluciones de seguridad
de forma manual o mediante librerías de terceros no oficiales.

Fastify tiene un ecosistema de plugins muy activo y mantenido, contando actualmente con más de 290 plugins oficiales (tanto de Fastify
como de la comunidad), lo que facilita la integración de funcionalidades adicionales sin preocuparse por la seguridad o el mantenimiento
a largo plazo. Algunos de ellos siendo: `@fastify/cors`, `@fastify/helmet`, `@fastify/jwt`, `@fastify/rate-limit`, `@fastify/throttle`, etc.

Fastify también permite la creación de plugins personalizados, lo que facilita la reutilización de código y la organización del proyecto.
(Véase el plugin para la base de datos en TypeORM [aquí](./src/plugins/typeorm.ts)). Dichos plugins pueden ser registrados a nivel global o
a nivel de ruta, lo que proporciona una gran flexibilidad en la gestión de dependencias y funcionalidades específicas para ciertas rutas.

### Logging
Fastify tiene un sistema de logging integrado basado en Pino, que es extremadamente rápido y eficiente, lo que permite un mejor
rendimiento y una menor sobrecarga en comparación con el sistema de logging de Express, que generalmente requiere la integración de
librerías externas como `morgan` o `winston`.

### Rendimiento
Fastify está diseñado para ser rápido y eficiente, con un enfoque en el rendimiento y la baja latencia. En comparación con Express, Fastify
puede manejar más solicitudes por segundo y tiene una menor latencia, lo que lo hace ideal para aplicaciones de alto rendimiento y escalables.

Cabe destacar que fastify tiene soporte para HTTP/2 mediante plugins, lo que puede mejorar aún más el rendimiento en situaciones donde hay
un mayor tráfico de usuarios y alta demanda de recursos (Aunque en cuyo caso, es recomendable usar la arquitectura de microservicios de NestJS).

### Tipado y Esquemas
Express necesita de middleware personalizados para validar el esquema y tipado de las solicitudes, acompañado de una librería de validación
externa como `Zod` o `Yup`.

Fastify, aunque también puede utilizar librerías de validación externas, tiene un sistema de validación de esquemas integrado basado en JSON
Schema, lo que facilita la validación de solicitudes y respuestas sin necesidad de middleware adicionales.
(Aunque en mi opinión, integrar `Zod` con Fastify es una mejor opción, dado que JSON Schema puede resultar un poco limitado y verboso a comparación).

Fastify también viene con soporte nativo para TypeScript, lo que facilita la escritura de código tipado y reduce la posibilidad de errores en
tiempo de ejecución, mientras que Express requiere la instalación de tipos adicionales para TypeScript.

### Request/Response Lifecycle Hooks (Middlewares vs. Hooks)
Express depende enteramente de una cadena lineal de middlewares, es simple, pero carece de granularidad. Si un middleware falla o muta un
objeto, es difícil de rastrear. Fastify ofrece un ciclo de vida orquestado con hooks explícitos. Esto lo hace vastamente superior al
momento de hacer interceptores predecibles o inyectar metadata de base de datos exactamente después de validación pero antes del controlador.

### Arquitectura de Ruteo y el "Radix Tree"
Express usa un array lineal para rutas. Cuando una petición llega, Express itera sobre este array uno a uno para encontrar una coincidencia.
Si tuvieses 100 rutas, la última toma más tiempo en coincidir que la primera.

Fastify usa un router de tipo "Radix Tree". No importa cuántas centenas de rutas tenga un servicio web, la coincidencia de rutas es un O(L)
(donde L es la longitud de la ruta), quiere decir, el tiempo de coincidencia es constante sin importar el número de rutas.

### Extensibilidad (Monkey-Patching vs. Decoration API)
Para pasar datos a lo largo de la petición, los desarrolladores usan "monkey-patching" en el objeto HTTP global de Node (`req.user = decoded`).
Esto destruye la inferencia de TypeScript causando tipado flojo.

Fastify prohibe el monkey-patching y en su lugar refuerza el uso de su API de decoración (`fastify.decorate()`), permitiendo una aumentación
limpia de módulos en TypeScript manteniendo memoria alojada optimizada bajo V8.

## Pruebas
Para ejecutar las pruebas, asegúrate de que el servidor esté corriendo y luego ejecuta:

```bash
npm test
```

Para generar el reporte de cobertura de código, ejecuta:

```bash
npm run test:coverage
```