const API_URL = 'http://localhost:3000/hqs';

const listaHqs = document.getElementById('listarHqs');
const mensagemVazia = document.getElementById('mensagemVazia');

const modal = document.getElementById('modalCadastro');
const formulario = document.getElementById('formHq');

async function carregarHqs() {
    try {
        mensagemVazia.textContent = 'Carregando HQs...';
        mensagemVazia.style.display = 'block';

        const resposta = await fetch(API_URL);

        if (!resposta.ok) {
            throw new Error('Não foi possível carregar as HQs.');
        }

        const hqs = await resposta.json();

        listaHqs.innerHTML = '';

        if (!Array.isArray(hqs) || hqs.length === 0) {
            mensagemVazia.textContent = 'Nenhuma HQ cadastrada no momento.';
            return;
        }

        mensagemVazia.style.display = 'none';

        hqs.forEach(hq => {
            const card = criarCard(hq);
            listaHqs.appendChild(card);
        });

    } catch (erro) {
        console.error('Erro ao carregar HQs:', erro);

        listaHqs.innerHTML = '';

        mensagemVazia.textContent =
            'Erro ao carregar as HQs. Verifique se o servidor está ligado.';

        mensagemVazia.style.display = 'block';
    }
}

function criarCard(hq) {

    const card = document.createElement('article');
    card.className = 'card-hq';

    const capa = document.createElement('img');

    capa.className = 'capa-hq';
    capa.alt = `Capa da HQ ${hq.titulo}`;
    capa.loading = 'lazy';

    const imagemIndisponivel = 'img/imagem-indisponivel.png';

    const urlImagem = String(hq.imagem_url || '').trim();

    capa.onerror = () => {
        capa.onerror = null;
        capa.src = imagemIndisponivel;
        capa.alt = 'Imagem não disponível';
    };

    if (urlImagem) {
        capa.src = urlImagem;
    } else {
        capa.src = imagemIndisponivel;
    }

    const info = document.createElement('div');
    info.className = 'info-hq';

    const titulo = document.createElement('h3');
    titulo.textContent = hq.titulo;

    const autor = document.createElement('p');
    autor.textContent = `Autor: ${hq.autor}`;

    const editora = document.createElement('p');
    editora.textContent = `Editora: ${hq.editora}`;

    const preco = document.createElement('span');
    preco.className = 'preco';

    preco.textContent = Number(hq.preco).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    });

    info.append(titulo, autor, editora, preco);

    if (formulario) {

        const acoes = document.createElement('div');
        acoes.className = 'acoes-card';

        const editar = document.createElement('button');

        editar.className = 'btn-editar';
        editar.textContent = 'Editar';

        editar.addEventListener('click', () => {
            editarHq(hq);
        });

        // BOTÃO EXCLUIR
        const excluir = document.createElement('button');

        excluir.className = 'btn-excluir';
        excluir.textContent = 'Excluir';

        excluir.addEventListener('click', () => {
            excluirHq(hq.id);
        });

        acoes.append(editar, excluir);

        info.appendChild(acoes);

    } else {

        const comprar = document.createElement('button');

        comprar.className = 'btn-comprar';
        comprar.textContent = 'Comprar';

        comprar.addEventListener('click', () => {

            alert(
                `Você selecionou a HQ "${hq.titulo}". O sistema de pedidos ainda será implementado.`
            );

        });

        info.appendChild(comprar);
    }

    card.append(capa, info);

    return card;
}

if (formulario) {

    const btnCadastrar = document.getElementById('btnCadastrar');
    const btnCancelar = document.getElementById('btnCancelar');

    const tituloModal = document.getElementById('tituloModal');

    btnCadastrar.addEventListener('click', () => {

        formulario.reset();

        formulario.elements.id.value = '';

        tituloModal.textContent = 'Cadastrar HQ';

        modal.showModal();

    });

    btnCancelar.addEventListener('click', () => {

        modal.close();

        formulario.reset();

    });

    formulario.addEventListener('submit', async (evento) => {

        evento.preventDefault();

        const dados = {

            titulo: formulario.elements.titulo.value.trim(),

            autor: formulario.elements.autor.value.trim(),

            editora: formulario.elements.editora.value.trim(),

            imagem_url: formulario.elements.imagem_url.value.trim(),

            preco: formulario.elements.preco.value

        };

        const id = formulario.elements.id.value;

        try {

            const resposta = await fetch(
                id ? `${API_URL}/${id}` : API_URL,
                {
                    method: id ? 'PUT' : 'POST',

                    headers: {
                        'Content-Type': 'application/json'
                    },

                    body: JSON.stringify(dados)
                }
            );

            const resultado = await resposta.json();

            if (!resposta.ok) {
                throw new Error(
                    resultado.erro || 'Erro ao salvar HQ.'
                );
            }

            alert(resultado.mensagem);

            modal.close();

            formulario.reset();

            carregarHqs();

        } catch (erro) {

            console.error('Erro ao salvar HQ:', erro);

            alert(erro.message);

        }

    });

}

function editarHq(hq) {

    if (!formulario) return;

    formulario.elements.id.value = hq.id;

    formulario.elements.titulo.value = hq.titulo;

    formulario.elements.autor.value = hq.autor;

    formulario.elements.editora.value = hq.editora;

    formulario.elements.imagem_url.value = hq.imagem_url;

    formulario.elements.preco.value = hq.preco;

    document.getElementById('tituloModal').textContent = 'Editar HQ';

    modal.showModal();

}

async function excluirHq(id) {

    const confirmar = confirm(
        'Tem certeza que deseja excluir esta HQ?'
    );

    if (!confirmar) return;

    try {

        const resposta = await fetch(`${API_URL}/${id}`, {

            method: 'DELETE'

        });

        const resultado = await resposta.json();

        if (!resposta.ok) {
            throw new Error(
                resultado.erro || 'Erro ao excluir HQ.'
            );
        }

        alert(resultado.mensagem);

        carregarHqs();

    } catch (erro) {

        console.error('Erro ao excluir HQ:', erro);

        alert(erro.message);

    }

}



carregarHqs();
