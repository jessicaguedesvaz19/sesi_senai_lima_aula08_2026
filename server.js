const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const app = express();

app.use(cors());
app.use(express.json());

const conexao = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'db_geekverse',
    waitForConnections: true,
    connectionLimit: 10
});

app.get('/hqs', async (req, res) => {
    try {
        const [hqs] = await conexao.query(
            'SELECT * FROM hqs ORDER BY id DESC'
        );

        res.json(hqs);
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro ao listar HQs.' });
    }
});

app.post('/hqs', async (req, res) => {
    try {
        const { titulo, autor, editora, imagem_url, preco } = req.body;

        if (!titulo || !autor || !editora || !imagem_url || preco === undefined || preco === '') {
            return res.status(400).json({ erro: 'Preencha todos os campos.' });
        }

        const valor = Number(preco);

        if (!Number.isFinite(valor) || valor <= 0) {
            return res.status(400).json({ erro: 'Informe um preço válido.' });
        }

        const [resultado] = await conexao.query(
            `INSERT INTO hqs (titulo, autor, editora, imagem_url, preco)
             VALUES (?, ?, ?, ?, ?)`,
            [titulo, autor, editora, imagem_url, valor]
        );

        res.status(201).json({
            mensagem: 'HQ cadastrada com sucesso!',
            id: resultado.insertId
        });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro ao cadastrar HQ.' });
    }
});

app.put('/hqs/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { titulo, autor, editora, imagem_url, preco } = req.body;

        if (!titulo || !autor || !editora || !imagem_url || preco === undefined || preco === '') {
            return res.status(400).json({ erro: 'Preencha todos os campos.' });
        }

        const valor = Number(preco);

        if (!Number.isFinite(valor) || valor <= 0) {
            return res.status(400).json({ erro: 'Informe um preço válido.' });
        }

        const [resultado] = await conexao.query(
            `UPDATE hqs
             SET titulo = ?, autor = ?, editora = ?, imagem_url = ?, preco = ?
             WHERE id = ?`,
            [titulo, autor, editora, imagem_url, valor, id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: 'HQ não encontrada.' });
        }

        res.json({ mensagem: 'HQ atualizada com sucesso!' });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro ao atualizar HQ.' });
    }
});

app.delete('/hqs/:id', async (req, res) => {
    try {
        const { id } = req.params;

        const [resultado] = await conexao.query(
            'DELETE FROM hqs WHERE id = ?',
            [id]
        );

        if (resultado.affectedRows === 0) {
            return res.status(404).json({ erro: 'HQ não encontrada.' });
        }

        res.json({ mensagem: 'HQ excluída com sucesso!' });
    } catch (erro) {
        console.error(erro);
        res.status(500).json({ erro: 'Erro ao excluir HQ.' });
    }
});

app.listen(3000, () => {
    console.log('Servidor rodando em http://localhost:3000');
});

