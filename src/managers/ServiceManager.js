export class ServiceManager {
    constructor() {
        this.services = [];
        this.nextId = 1;
    }

    #validateService(serviceData) {
        if (
            !serviceData ||
            typeof serviceData !== "object" ||
            Array.isArray(serviceData)
        ) {
            throw new Error("Los datos del servicio deben ser un objeto");
        }

        const { name, description, duration, price, category, available } =
            serviceData;

        if (
            typeof name !== "string" || !name.trim() ||
            typeof description !== "string" || !description.trim() ||
            typeof category !== "string" || !category.trim()
        ) {
            throw new Error("Nombre, descripción y categoría son obligatorios");
        }

        if (!Number.isInteger(duration) || duration <= 0) {
            throw new Error("La duración debe ser un número entero positivo");
        }

        if (!Number.isFinite(price) || price < 0) {
            throw new Error("El precio debe ser un número no negativo");
        }

        if (typeof available !== "boolean") {
            throw new Error("La disponibilidad debe ser un valor booleano");
        }

        return {
            name: name.trim(),
            description: description.trim(),
            duration,
            price,
            category: category.trim(),
            available
        };
    }

    getServices() {
        return this.services.map(service => ({ ...service }));
    }

    getServiceById(id) {
        const service = this.services.find(service => service.id === id);

        return service ? { ...service } : null;
    }

    addService(serviceData) {
        const validatedData = this.#validateService(serviceData);

        const newService = {
            id: this.nextId++,
            ...validatedData
        };

        this.services.push(newService);

        return { ...newService };
    }

    updateService(id, updatedData) {
        const index = this.services.findIndex(service => service.id === id);

        if (index === -1) {
            return null;
        }

        if (
            !updatedData ||
            typeof updatedData !== "object" ||
            Array.isArray(updatedData)
        ) {
            throw new Error("Los datos de actualización deben ser un objeto");
        }

        const validatedData = this.#validateService({
            ...this.services[index],
            ...updatedData
        });

        this.services[index] = {
            id: this.services[index].id,
            ...validatedData
        };

        return { ...this.services[index] };
    }

    deleteService(id) {
        const index = this.services.findIndex(service => service.id === id);

        if (index === -1) {
            return null;
        }

        const [deletedService] = this.services.splice(index, 1);

        return deletedService;
    }
}