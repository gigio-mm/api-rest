import express, { NextFunction, Request, Response } from "express"
import { routes } from "./routes"
import { AppError } from "./utils/AppError"
import { ZodError } from "zod"

const PORT = 3333

const app = express()
app.use(express.json())

app.use(routes)


/**
 * 400 (Bad Request): Erro do Cliente
 * 500 (Internal Server Error): Erro do Servidor
 */
app.use((error: any, request: Request, response: Response, _: NextFunction) => {
    if(error instanceof AppError) {
        return response.status(error.statusCode).json({ message: error.message})
    }

    if(error instanceof ZodError) {
        return response
        .status(400)
        .json({ message: "Validation Error!", issue: error.format() })
    }

    response.status(500).json({ message: error.message })
})

app.listen(PORT, () => console.log(`Server is running on port ${PORT}`))