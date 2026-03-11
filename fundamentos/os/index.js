import os from "node:os";

const system = os.platform();
const freeMemory = (os.freemem() / 1024 / 1024).toFixed(2);
console.log(system);
console.log(`${freeMemory} MB`);
console.log(os.freemem());
