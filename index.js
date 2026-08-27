import express from "express";
import "dotenv/config";

import { obtenerJoyas, obtenerJoyasPorFiltros } from "./consultas.js";

import { prepararHATEOAS } from "./hateoas.js";
import { registrarConsulta } from "./middleware.js";

const app = express();

app.use(express.json());

app.use("/joyas", registrarConsulta);

app.get("/joyas", async (req, res) => {
  try {
    const joyas = await obtenerJoyas(req.query);

    const hateoas = prepararHATEOAS(joyas);

    res.json(hateoas);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Error al obtener las joyas",
    });
  }
});

app.get("/joyas/filtros", async (req, res) => {
  try {
    const joyas = await obtenerJoyasPorFiltros(req.query);

    res.json(joyas);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Error al filtrar las joyas",
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor disponible en http://localhost:${PORT}`);
});
