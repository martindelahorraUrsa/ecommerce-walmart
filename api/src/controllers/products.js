const path = require("path");
const catalog = require(path.join(__dirname, "../../catalog.json"));

const VALID_SORT_FIELDS = ["price", "name", "brand", "category"];
const VALID_SORT_ORDERS = ["asc", "desc"];

const getProducts = (req, res) => {
  const {
    page = 1,
    limit = 5,
    search = "",
    category,
    brand,
    minPrice,
    maxPrice,
    sortBy = "name",
    sortOrder = "asc",
  } = req.query;

  const pageNum = parseInt(page, 10);
  const limitNum = parseInt(limit, 10);

  if (isNaN(pageNum) || pageNum < 1) {
    return res.status(400).json({ error: "El parámetro 'page' debe ser un entero positivo" });
  }
  if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
    return res.status(400).json({ error: "El parámetro 'limit' debe ser un entero entre 1 y 100" });
  }
  if (!VALID_SORT_FIELDS.includes(sortBy)) {
    return res.status(400).json({ error: `'sortBy' debe ser uno de: ${VALID_SORT_FIELDS.join(", ")}` });
  }
  if (!VALID_SORT_ORDERS.includes(sortOrder)) {
    return res.status(400).json({ error: "'sortOrder' debe ser 'asc' o 'desc'" });
  }

  let results = [...catalog];

  // Búsqueda por texto en nombre o descripción
  if (search.trim()) {
    const term = search.trim().toLowerCase();
    results = results.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term)
    );
  }

  // Filtro por categoría
  if (category) {
    const cat = category.toLowerCase();
    results = results.filter((p) => p.category.toLowerCase() === cat);
  }

  // Filtro por marca
  if (brand) {
    const br = brand.toLowerCase();
    results = results.filter((p) => p.brand.toLowerCase() === br);
  }

  // Filtro por precio mínimo
  if (minPrice !== undefined) {
    const min = parseFloat(minPrice);
    if (isNaN(min)) {
      return res.status(400).json({ error: "'minPrice' debe ser un número válido" });
    }
    results = results.filter((p) => p.price >= min);
  }

  // Filtro por precio máximo
  if (maxPrice !== undefined) {
    const max = parseFloat(maxPrice);
    if (isNaN(max)) {
      return res.status(400).json({ error: "'maxPrice' debe ser un número válido" });
    }
    results = results.filter((p) => p.price <= max);
  }

  // Ordenamiento
  results.sort((a, b) => {
    let valA = a[sortBy];
    let valB = b[sortBy];
    if (typeof valA === "string") valA = valA.toLowerCase();
    if (typeof valB === "string") valB = valB.toLowerCase();
    if (valA < valB) return sortOrder === "asc" ? -1 : 1;
    if (valA > valB) return sortOrder === "asc" ? 1 : -1;
    return 0;
  });

  // Paginación
  const total = results.length;
  const totalPages = Math.ceil(total / limitNum);
  const offset = (pageNum - 1) * limitNum;
  const items = results.slice(offset, offset + limitNum);

  res.json({
    data: items,
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages,
      hasNextPage: pageNum < totalPages,
      hasPrevPage: pageNum > 1,
    },
    filters: {
      search: search || null,
      category: category || null,
      brand: brand || null,
      minPrice: minPrice ? parseFloat(minPrice) : null,
      maxPrice: maxPrice ? parseFloat(maxPrice) : null,
    },
    sort: { sortBy, sortOrder },
  });
};

const getProductById = (req, res) => {
  const { id } = req.params;
  const product = catalog.find((p) => p.id === id);

  if (!product) {
    return res.status(404).json({ error: `Producto con id '${id}' no encontrado` });
  }

  res.json({ data: product });
};

module.exports = { getProducts, getProductById };
