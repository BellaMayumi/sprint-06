
import express from "express";
import { lerMensagens, salvarMensagens } from "../store.js";

const router = express.Router();

// GET - Buscar mensagens
router.get("/mensagens", async (req, res) => {
    try {
        const mensagens = await lerMensagens();
        res.json(mensagens);
    } catch (erro) {
        res.status(500).json({ erro: "Erro ao buscar mensagens." });
    }
});

// POST - Cadastrar mensagem
router.post("/mensagens", async (req, res) => {
    try {
        const { usuario, texto } = req.body;

        if (!usuario || !texto) {
            return res.status(400).json({
                erro: "Preencha o nome e a mensagem."
            });
        }

        const mensagens = await lerMensagens();

        const novaMensagem = {
            usuario,
            texto,
            data: new Date()
        };

        mensagens.push(novaMensagem);
        await salvarMensagens(mensagens);

        res.status(201).json(novaMensagem);
    } catch (erro) {
        res.status(500).json({ erro: "Erro ao salvar mensagem." });
    }
});

export default router;
