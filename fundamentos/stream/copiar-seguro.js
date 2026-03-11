import { pipeline } from "node:stream/promises";
import fs from "node:fs";
async function copiarSeguro() {
  try {
    await pipeline(
      fs.createReadStream("archivo.txt"),
      fs.createWriteStream("copia.txt"),
    );
    console.log("copia segura completada");
  } catch (error) {
    console.error("fallo en la copia: ", error);
  }
}

copiarSeguro();
