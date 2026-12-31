import { app } from "./app.js";
import { ServiceManager } from "./managers/ServiceManager.js";

// Inicialización de la aplicación y visualización de la configuración
console.log("Aplicación iniciada");
console.log("Puerto:", app.port);
console.log("Entorno:", app.nodeEnv);

// Creación de la instancia de ServiceManager
const manager = new ServiceManager();

// Creación de servicios con identificadores autogenerados
const service1 = manager.addService({
    name: "Manicura",
    description: "Servicio de manicura semipermanente",
    duration: 60,
    price: 52,
    category: "Estética",
    available: true
});

// Comprobación de que false es un valor válido para available
const service2 = manager.addService({
    name: "Pedicura",
    description: "Servicio de pedicura completa",
    duration: 45,
    price: 60,
    category: "Estética",
    available: false
});

console.log("Servicios creados:");
console.log(service1);
console.log(service2);

// Consulta de todos los servicios registrados
console.log("Listado de servicios:");
console.log(manager.getServices());

// Búsqueda de un servicio por su identificador
console.log("Servicio encontrado por ID:");
console.log(manager.getServiceById(service1.id));

// Actualización de un servicio y comprobación de la inmutabilidad del ID
console.log("Actualización de servicio:");

const updatedService = manager.updateService(service1.id, {
    id: 999,
    price: 75,
    available: false
});

console.log(updatedService);

// Eliminación de un servicio existente
console.log("Servicio eliminado:");

const deletedService = manager.deleteService(service2.id);

console.log(deletedService);

// Verificación del listado después de la eliminación
console.log("Listado después de eliminar:");
console.log(manager.getServices());

// Comprobación del comportamiento ante identificadores inexistentes
console.log("Búsqueda de servicio inexistente:");
console.log(manager.getServiceById(999));

console.log("Actualización de servicio inexistente:");
console.log(manager.updateService(999, { price: 100 }));

console.log("Eliminación de servicio inexistente:");
console.log(manager.deleteService(999));

// Validación de campos obligatorios y captura del error esperado
console.log("Intento de crear un servicio incompleto:");

try {
    manager.addService({
        name: "Masaje",
        price: 80
    });
} catch (error) {
    console.log("Error esperado:", error.message);
}