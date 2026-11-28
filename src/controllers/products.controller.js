import * as productModel from "../models/products.models.js";

export const getProducts = async (req, res) => {
    const categoryId = req.query.categoryId;

    const filteredProducts = await productModel.findAll(categoryId);

    res.json(filteredProducts)
};

export const getProductById = async (req, res) => {
    try {
        const productId = req.params.id;

        const product = await productModel.findById(productId);

        if (!product) {
            return res.status(404).json({ error: "Producto no encontrado." });
        }

        res.json(product);
    } catch (error) {
        res.status(500).json({ error: "Error al obtener el producto." });
    }
};

export const createProduct = async (req, res) => {
    const { name, price, categoryId } = req.body ?? {};

    if (!name || !price || !categoryId) {
        return res.status(422).json({ error: "Faltan datos del producto." });
    }

    const newProduct = await productModel.createProduct(name, price, categoryId);

    res.status(201).json(newProduct);
};

export const updateProduct = async (req, res) => {
    const { id } = req.params;
    const { name, price, categoryId } = req.body ?? {};

    if (!name || !price || !categoryId) {
        return res.status(422).json({ error: "Faltan datos del producto." });
    }

    const updatedProduct = await productModel.update(id, { name, price, categoryId });

    if (!updatedProduct) {
        return res.status(404).json({ error: "Producto no encontrado." });
    };

    res.json(updatedProduct);
};

export const deleteProduct = async (req, res) => {
    const { id } = req.params;

    const removedProduct = await productModel.remove(id);

    if (!removedProduct) {
        return res.status(404).json({ error: "Producto no encontrado." });
    }

    res.json(removedProduct);
};
