export const prepararHATEOAS = (joyas) => {
  const results = joyas.map((joya) => ({
    name: joya.nombre,
    href: `/joyas/joya/${joya.id}`,
  }));

  const totalJoyas = joyas.length;

  const stockTotal = joyas.reduce((total, joya) => total + joya.stock, 0);

  return {
    totalJoyas,
    stockTotal,
    results,
  };
};
