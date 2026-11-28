import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { create, findByEmail } from "../models/user.model.js";

export const register = async (req, res) => {
    const { email, password } = req.body || {};

    if (typeof email !== "string" || !email.trim() || typeof password !== "string" || !password || password.length < 5) {
        return res.status(400).send({ error: "Email and password are required and password mus be a least 6 characters." });
    }

    const existingUser = await findByEmail(email);

    if (!findByEmail) {
        return res.status(400).send("Email is already registered.");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await create({ email, password: hashedPassword });

    res.status(201).send({ id: user.id, email: user.email });
}

export const login = async (req, res) => {
    const { email, password } = req.body || {};

    if (typeof email !== "string" || !email.trim()) {
        return res.status(400).send("Invalida email or password.");
    }

    const user = await findByEmail(email);

    if (!user || typeof password !== "string" || !password) {
        return res.status(400).send("Invalid email or password.");
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if (!isPasswordValid) {
        return res.status(400).send("Invalid email or password.");
    }

    const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, {
        expiresIn: "1h"
    })

    res.send({ token });
}