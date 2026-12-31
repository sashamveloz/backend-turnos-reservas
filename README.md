# Sistema de gestión de turnos y reservas

## Descripción

Proyecto desarrollado como primera preentrega del curso de Programación
Backend I de Coderhouse.

Consiste en la implementación de un administrador de servicios mediante
Node.js y JavaScript, utilizando programación orientada a objetos y
módulos ECMAScript (ESM).

La aplicación permite crear, consultar, actualizar y eliminar servicios,
incorporando validaciones de datos y generación automática de
identificadores.

Los datos se almacenan en memoria mediante un array y se pierden al
finalizar la ejecución del programa.

## Tecnologías utilizadas

- JavaScript
- Node.js v24
- ECMAScript Modules (ESM)
- npm
- dotenv

## Estructura del proyecto

```text
backend-turnos-reservas/
├── src/
│   ├── config/
│   │   └── env.config.js
│   ├── managers/
│   │   └── ServiceManager.js
│   ├── app.js
│   └── server.js
├── .env.example
├── .gitignore
├── package-lock.json
├── package.json
└── README.md
```

## Instalación

Se requiere tener Node.js y npm instalados.

1. Clonar o descargar el repositorio.
2. Abrir una terminal en la raíz del proyecto.
3. Instalar las dependencias mediante el siguiente comando:

```bash
npm install
```

## Variables de entorno

Crear un archivo `.env` en la raíz del proyecto utilizando
`.env.example` como referencia.

```env
PORT=8080
NODE_ENV=development
```

| Variable | Descripción | Valores permitidos |
|---|---|---|
| PORT | Puerto de la aplicación | Número entero entre 1 y 65535 |
| NODE_ENV | Entorno de ejecución | development, production, test |

La aplicación valida ambas variables durante el inicio y detiene su
ejecución si alguna está ausente o contiene un valor inválido.

El archivo `.env` se encuentra excluido del repositorio mediante
`.gitignore`.

## Ejecución

Ejecutar el siguiente comando desde la raíz del proyecto:

```bash
npm start
```

Los resultados de las operaciones y las comprobaciones funcionales se
mostrarán en la terminal.

## Recurso services

Cada servicio representa una prestación disponible dentro del sistema
de turnos y reservas.

### Estructura de un servicio

```json
{
  "id": 1,
  "name": "Manicura",
  "description": "Servicio de manicura semipermanente",
  "duration": 60,
  "price": 52,
  "category": "Estética",
  "available": true
}
```

| Propiedad | Tipo | Descripción |
|---|---|---|
| id | Number | Identificador generado automáticamente |
| name | String | Nombre del servicio |
| description | String | Descripción del servicio |
| duration | Number | Duración en minutos |
| price | Number | Precio del servicio |
| category | String | Categoría del servicio |
| available | Boolean | Disponibilidad del servicio |

### Validaciones

- El identificador se genera automáticamente y no puede modificarse mediante updateService.
- Los campos de texto son obligatorios y no pueden estar vacíos.
- La duración debe ser un número entero positivo.
- El precio debe ser un número finito mayor o igual a cero.
- La disponibilidad debe ser un valor booleano.
- Tanto true como false son valores válidos para available.

## Métodos de ServiceManager

### Inicialización

```javascript
import { ServiceManager } from "./managers/ServiceManager.js";

const manager = new ServiceManager();
```

Los siguientes ejemplos están pensados para ejecutarse en orden
desde `src/server.js`.

### addService(serviceData)

Valida los datos recibidos, genera un identificador numérico y registra
un nuevo servicio. Si los datos son inválidos, genera un error descriptivo.

```javascript
const service = manager.addService({
    name: "Manicura",
    description: "Servicio de manicura semipermanente",
    duration: 60,
    price: 52,
    category: "Estética",
    available: true
});
```

### getServices()

Devuelve un array con todos los servicios registrados.

```javascript
manager.getServices();
```

### getServiceById(id)

Devuelve el servicio correspondiente al identificador recibido o
`null` si no existe.

```javascript
manager.getServiceById(service.id);
```

### updateService(id, updatedData)

Actualiza los datos de un servicio existente, conserva su identificador
original y devuelve el servicio actualizado.

Si el servicio no existe, devuelve `null`.

```javascript
manager.updateService(service.id, {
    price: 75,
    available: false
});
```

### deleteService(id)

Elimina el servicio correspondiente al identificador recibido y devuelve
el servicio eliminado o `null` si no existe.

```javascript
manager.deleteService(service.id);
```

## Comprobaciones funcionales

El archivo `src/server.js` incluye pruebas de los siguientes escenarios:

- Creación de servicios válidos.
- Generación automática de identificadores.
- Registro de servicios con disponibilidad false.
- Consulta de todos los servicios.
- Búsqueda por identificador.
- Actualización de propiedades.
- Protección del identificador durante la actualización.
- Eliminación de servicios.
- Consulta, actualización y eliminación de servicios inexistentes.
- Gestión de errores ante servicios incompletos.

## Autora

Sasha Veloz

Programación Backend I - Coderhouse