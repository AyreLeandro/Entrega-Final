import * as categoriesModel from "../models/categories.model.js";

export const getCategories = async (req, res) => {
    const categories = await categoriesModel.findAll();

    res.json(categories);
};

export const createCategory = async (req, res) => {
    const { name } = req.body;

    if (!name) {
        return res.status(422).json({ error: "El nombre es requerido." });
    }

    const newCategory = await categoriesModel.createCategories(name);

    res.status(201).json(newCategory);
};

export const updateCategory = async (req, res) => {
    const { id } = req.params;
    const { name } = req.body ?? {};

    if (!name) {
        return res.status(422).json({ error: "El nombre es requerido. " });
    }

    const updatedCategory = await categoriesModel.updateCategories(id, { name });

    if (!updatedCategory) {
        return res.satuts(404).json({ error: "Categoria no encontrada." });
    }

    res.json(updatedCategory);
};