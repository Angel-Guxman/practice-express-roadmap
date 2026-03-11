import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";
import cors from "cors";
import "dotenv/config";
import { loggerMiddleware } from "@/middlewares/logger-middleware.js";

const app = express();
app.use(express.json());
app.use(cors());
app.use(loggerMiddleware);

const PORT = process.env.PORT ?? 3000;

// 3. Middleware solo para rutas que empiecen con /api
app.use("/api", (_req, res, next) => {
  console.log("Petición a la API → añadiendo header custom");
  res.setHeader("X-Powered-By", "Mi API 2026");
  next();
});

app.get("/api/ping", (_req, res) => {
  res.send("pong");
});

app.get("/hola", (_req, res) => {
  res.json({ mensaje: "Hola desde GET /hola" });
});

app.get("/users/:id", (req, res) => {
  const userId = req.params.id;
  res.send(`Detalles del usuario: ${userId}`);
});

app.get("/search", (req, res) => {
  const { nombre, edad } = req.query;
  res.json({
    busqueda: "ok",
    nombre: nombre || "no especificado",
    edad: edad || "no especificada",
  });
});

const logger = (req: Request, _res: Response, next: NextFunction) => {
  console.log(`Persona pidió: ${req.params.id}`);
  next();
};
app.get("/personas/:id", logger, (req, res) => {
  res.json({ id: req.params.id });
});

app.get(
  "/salir",
  (req: Request, _res: Response, _next: NextFunction) => {
    console.log(`peticion en ${req.url}`);
    //next();
  },
  (_req, res) => {
    res.send("Adiós! No se ejecuta nada más después de esto.");
  },
);

app.listen(PORT, () => {
  console.log(`servidor corriendo en el puerto ${PORT}`);
});
