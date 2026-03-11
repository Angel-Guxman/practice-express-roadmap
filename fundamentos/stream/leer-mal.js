import fs from "node:fs/promises";
const data = await fs.readFile("gigante.txt");
console.log(`Tamaño del archivo gigante ${data.length}`);
