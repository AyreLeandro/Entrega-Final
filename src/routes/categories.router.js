import { Router } from "express";

const router = Router();

import { readFile } from "fs/promises";

const dataURL = new URL("../../data/catalogo.json", import.meta.url);

const readCatalogo = async () => {
    const catalogoJSON = await readFile(dataURL, "utf-8");
    const catalogo = JSON.parse(catalogoJSON);
    return catalogo;
};

router.get("/api/categorias", async (req, res) => {
    const { categories } = await readCatalogo();
    res.send(categories);
});

export default router;