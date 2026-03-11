import http from "http";

const server = http.createServer((req, res) => {
  res.end("hello");
});
server.listen(4000, () => {
  console.log("servidor corriendo el el puerto 4000");
});
