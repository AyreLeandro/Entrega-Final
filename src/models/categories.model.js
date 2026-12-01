import { collection, getDocs, addDoc, doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../config/firebase.js";

const categoriesCollection = collection(db, "categories");

export const findAll = async () => {
    const categoriesSnashot = await getDocs(categoriesCollection);
    const categories = categoriesSnashot.docs.map(doc => ({ id: doc.id, ...doc.data() }))

    return categories;
};

export const createCategories = async (name) => {
    const caregoriesRef = await addDoc(categoriesCollection, {
        name
    });

    return { id: caregoriesRef.id, name };
};

export const updateCategories = async (id, { name }) => {
    const docRef = doc(categoriesCollection, id);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
        return null;
    }

    await updateDoc(docRef, { name });

    return { id: docSnap.id, name };
};