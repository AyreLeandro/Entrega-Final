import { write } from "fs";
import { readFile, writeFile } from "fs/promises";

const dataURL = new URL("../../data/catalogo.json", import.meta.url);

const readCatalogo = async () => {
    const catalogoJSON = await readFile(dataURL, "utf-8");
    const catalogo = JSON.parse(catalogoJSON);
    return catalogo;
};

const writeCatalogo = async (catalogo) => {
    const catalogoJSON = JSON.stringify(catalogo, null, 2);
    await writeFile(dataURL, catalogoJSON, "utf-8");
}

export const findAll = async (categoryId) => {
    const { products } = await readCatalogo();

    if (!categoryId) {
        return products;
    }

    return products.filter((p) => p.categoryId === parseInt(categoryId));
};

export const findById = async (id) => {
    const { products } = await readCatalogo();

    return products.find((p) => p.id === parseInt(id));
};

export const createProduct = async (name, price, categoryId) => {
    const catalogo = await readCatalogo();

    const ids = catalogo.products.map((p) => p.id)
    const nextId = Math.max(0, ...ids) + 1;

    const newProduct = {
        id: nextId,
        name,
        price,
        categoryId,
    };

    catalogo.products.push(newProduct);

    await writeCatalogo(catalogo);

    return newProduct;
};

export const remove = async (id) => {
    const catalogo = await readCatalogo();

    const index = catalogo.products.findIndex((p) => p.id === parseInt(id));

    if (index === -1) {
        return null;
    }

    const [removedProduct] = catalogo.products.splice(index, 1);

    await writeCatalogo(catalogo);

    return removedProduct;

};

export const update = async (id, { name, price, categoryId }) => {
    const catalogo = await readCatalogo();

    const product = catalogo.products.find((p) => p.id === parseInt(id));

    if (!product) {
        return null;
    }

    product.name = name;
    product.price = price;
    product.categoryId = categoryId;

    await writeCatalogo(catalogo);

    return product;
};