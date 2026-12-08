import { lerMensagens, salvarMensagens } from "../store.js";

export async function listarMensagens() {
    return await lerMensagens();
}

export async function buscarMensagemPorId(id) {
    const mensagens = await lerMensagens();
    return mensagens.find(mensagem => mensagem.id === Number(id));
}

export async function adicionarMensagem(mensagem) {
    const mensagens = await lerMensagens();

    const novoId = mensagens.length > 0
        ? Math.max(...mensagens.map(m => m.id)) + 1
        : 1;

    const novaMensagem = {
        id: novoId,
        ...mensagem,
        data: new Date().toISOString()
    };

    mensagens.push(novaMensagem);
    await salvarMensagens(mensagens);

    return novaMensagem;
}

export async function contarMensagens() {
    const mensagens = await lerMensagens();
    return mensagens.length;
}