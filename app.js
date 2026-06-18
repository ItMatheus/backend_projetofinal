import express from 'express';
import path from "path"
import cors from 'cors';

const app = express()
app.use(cors())
app.use(express.json())

export default app