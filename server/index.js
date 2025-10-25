import express from 'express';
import cors from 'cors';

import connectToDatabase from './db/db.js';

import userRouter from './routes/userRoute.js'
import authRouter from './routes/authRoute.js'

connectToDatabase()
const app = express()
app.use(cors())
app.use(express.json())

app.use("/api/users", userRouter)
app.use("/api/auth", authRouter)

app.listen(process.env.PORT, () => {
    console.log(`Servidor rodando na porta ${process.env.PORT}`)
})