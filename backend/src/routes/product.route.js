
import Router from "express";
import { getAllProducts, createProduct, getProductById, updateProductById, deleteProductById } from "../controller/products.controller.js";

const router = Router();

router.get("/products", getAllProducts);
router.post("/products", createProduct);
router.get("/products/:id", getProductById);
router.put("/products/:id", updateProductById);
router.delete("/products/:id", deleteProductById);

export default router;