import pool from "./db.js";

export const obtenerJoyas = async ({
  limits = 5,
  page = 1,
  order_by = "id_ASC",
}) => {
  const limite = Number(limits);
  const pagina = Number(page);
  const offset = (pagina - 1) * limite;

  const [campoSolicitado, direccionSolicitada] = order_by.split("_");

  const camposPermitidos = [
    "id",
    "nombre",
    "categoria",
    "metal",
    "precio",
    "stock",
  ];

  const campo = camposPermitidos.includes(campoSolicitado)
    ? campoSolicitado
    : "id";

  const direccion =
    direccionSolicitada?.toUpperCase() === "DESC" ? "DESC" : "ASC";

  const consulta = `
    SELECT *
    FROM inventario
    ORDER BY ${campo} ${direccion}
    LIMIT $1
    OFFSET $2
  `;

  const { rows } = await pool.query(consulta, [limite, offset]);

  return rows;
};

export const obtenerJoyasPorFiltros = async ({
  precio_max,
  precio_min,
  categoria,
  metal,
}) => {
  const filtros = [];
  const valores = [];

  if (precio_min !== undefined) {
    valores.push(Number(precio_min));
    filtros.push(`precio >= $${valores.length}`);
  }

  if (precio_max !== undefined) {
    valores.push(Number(precio_max));
    filtros.push(`precio <= $${valores.length}`);
  }

  if (categoria !== undefined) {
    valores.push(categoria);
    filtros.push(`categoria = $${valores.length}`);
  }

  if (metal !== undefined) {
    valores.push(metal);
    filtros.push(`metal = $${valores.length}`);
  }

  let consulta = "SELECT * FROM inventario";

  if (filtros.length > 0) {
    consulta += ` WHERE ${filtros.join(" AND ")}`;
  }

  const { rows } = await pool.query(consulta, valores);

  return rows;
};
