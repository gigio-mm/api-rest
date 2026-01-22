import { Router } from "express";
import { myMiddleware } from "../middlewares/myMiddleware";
import { ProductController } from "../controllers/ProductsController";

const productsRoutes = Router()
const productsController = new ProductController()

productsRoutes.get("/", productsController.index)

// Middleware local em uma rota específica
productsRoutes.post("/", myMiddleware, productsController.create)

export { productsRoutes }