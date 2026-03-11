import path from "node:path";
const fullPath = path.join("usuarios", "admin", "config.json");
const extension = path.extname(fullPath);
console.log(extension);
