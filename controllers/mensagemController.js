import {
    listarMensagens,
    buscarMensagemPorId,
    adicionarMensagem,
    contarMensagens
} from "../models/mensagemModel.js";

export function status(req, res) {
    res.json({
        status: "online",
        sprint: 6
    });
}

export function sobre(req, res) {
    res.send("Mensageiro Local com Node.js, Express e ES Modules.");
}

export async function getMensagens(req, res) {
    try {
        const mensagens = await listarMensagens();
        res.json(mensagens);
    } catch (erro) {
        res.status(500).json({ erro: "Erro ao buscar mensagens." });
    }
}

export async function getMensagemPorId(req, res) {
    try {
        const mensagem = await buscarMensagemPorId(req.params.id);

        if (!mensagem) {
            return res.status(404).json({
                erro: "Mensagem não encontrada."
            });
        }

        res.json(mensagem);
    } catch (erro) {
        res.status(500).json({ erro: "Erro ao buscar mensagem." });
    }
}

export async function getTotalMensagens(req, res) {
    try {
        const total = await contarMensagens();
        res.json({ total });
    } catch (erro) {
        res.status(500).json({ erro: "Erro ao contar mensagens." });
    }
}

export async function postMensagem(req, res) {
    try {
        const { usuario, texto } = req.body;

        if (
            typeof usuario !== "string" ||
            !usuario.trim() ||
            typeof texto !== "string" ||
            !texto.trim()
        ) {
            return res.status(400).json({
                erro: "Informe usuário e mensagem."
            });
        }

        if (usuario.length > 40 || texto.length > 500) {
            return res.status(400).json({
                erro: "Nome ou mensagem muito longos."
            });
        }

        const mensagem = await adicionarMensagem({
            usuario: usuario.trim(),
            texto: texto.trim()
        });

        res.status(201).json(mensagem);
    } catch (erro) {
        res.status(500).json({
            erro: "Não foi possível salvar a mensagem."
        });
    }
}