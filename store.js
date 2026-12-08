import fs from "fs/promises";

const caminhoArquivo = "./data/mensagens.json";

export async function lerMensagens() {
    try {
        const dados = await fs.readFile(caminhoArquivo, "utf-8");
        return JSON.parse(dados);
    } catch (erro) {
        if (erro.code === "ENOENT") {
            return [];
        }
        throw erro;
    }
}

export async function salvarMensagens(mensagens) {
    await fs.writeFile(
        caminhoArquivo,
        JSON.stringify(mensagens, null, 2),
        "utf-8"
    );
}