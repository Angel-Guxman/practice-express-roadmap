import crypto from "node:crypto";

const hash = crypto
  .createHash("sha256")
  .update("mi-password-secreta")
  .digest("hex");
console.log(hash);
