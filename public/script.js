
const formulario = document.getElementById('form-mensagem');
const campoUsuario = document.getElementById('usuario');
const campoTexto = document.getElementById('texto');
const listaMensagens = document.getElementById('lista-mensagens');
const mensagemStatus = document.getElementById('status');
const campoTotal = document.getElementById('total');

// GET - Busca as mensagens no servidor
async function carregarMensagens() {
    try {
        const resposta = await fetch('/mensagens');

        if (!resposta.ok) {
            throw new Error('Erro ao buscar mensagens.');
        }

        const mensagens = await resposta.json();

        listaMensagens.innerHTML = '';

        campoTotal.textContent = `Total de mensagens: ${mensagens.length}`;

        if (mensagens.length === 0) {
            listaMensagens.textContent = 'Nenhuma mensagem cadastrada.';
            return;
        }

        mensagens.forEach((mensagem) => {
            const card = document.createElement('div');
            card.className = 'mensagem';

            const nome = document.createElement('h3');
            nome.textContent = mensagem.usuario;

            const texto = document.createElement('p');
            texto.textContent = mensagem.texto;

            const data = document.createElement('p');
            data.className = 'data';
            data.textContent = new Date(mensagem.data).toLocaleString('pt-BR');

            card.appendChild(nome);
            card.appendChild(texto);
            card.appendChild(data);

            listaMensagens.appendChild(card);
        });

    } catch (erro) {
        mensagemStatus.textContent = 'Não foi possível carregar as mensagens.';
    }
}

// POST - Envia uma nova mensagem ao servidor
formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();

    const novaMensagem = {
        usuario: campoUsuario.value,
        texto: campoTexto.value
    };

    try {
        const resposta = await fetch('/mensagens', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(novaMensagem)
        });

        const dados = await resposta.json();

        if (!resposta.ok) {
            throw new Error(dados.erro || 'Erro ao enviar mensagem.');
        }

        mensagemStatus.textContent = 'Mensagem enviada com sucesso!';

        formulario.reset();

        // Atualiza a interface com as mensagens do servidor
        await carregarMensagens();

    } catch (erro) {
        mensagemStatus.textContent = erro.message;
    }
});

// Carrega as mensagens quando a página abre
carregarMensagens();
