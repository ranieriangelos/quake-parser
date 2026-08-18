import express from "express";
import gameRouter from "./router/GameRouter";

const app = express();

app.use(express.json());

app.use("/", gameRouter);

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});