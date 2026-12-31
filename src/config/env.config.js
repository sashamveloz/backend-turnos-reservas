import dotenv from "dotenv";

dotenv.config();

const PORT = Number(process.env.PORT);
const NODE_ENV = process.env.NODE_ENV;

if (!Number.isInteger(PORT) || PORT < 1 || PORT > 65535) {
    throw new Error("PORT debe ser un número entero entre 1 y 65535");
}

if (!["development", "production", "test"].includes(NODE_ENV)) {
    throw new Error("NODE_ENV debe ser development, production o test");
}

export { PORT, NODE_ENV };