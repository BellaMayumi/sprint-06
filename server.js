import express from "express";
import mensagemRoutes from "./routes/mensagemRoutes.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
    res.send("Servidor rodando!");
});

app.use("/", mensagemRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});