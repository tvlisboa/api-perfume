const express = require('express')
const app = express();
const port = 3001

/**
 * Faz requisicao do corpo json com as informacoes para cadastro
 */

app.use(express.json())

/**
 * Criação de um array para armazenar os dados
 * Femininos
 * Masculinos
 * Compartilhaveis
 */

let perfumes = [
    { id: 1, titulo: "Versace Eros", genero: "Masculino", score: "5", preco: "459.00" },
    { id: 2, titulo: "Prada Paradigme", genero: "Masculino", score: "3", preco: "899.00" },
    { id: 3, titulo: "Ch Men Wild", genero: "Masculino", score: "3", preco: "750.00" },
    { id: 4, titulo: "Born in Roma", genero: "Masculino", score: "4", preco: "1100.00" },
    { id: 5, titulo: "Tommy Summer", genero: "Masculino", score: "5", preco: "499.00" },
    { id: 6, titulo: "Million Gold", genero: "Feminino", score: "3", preco: "529.00" },
    { id: 7, titulo: "Coach Gold", genero: "Feminino", score: "5", preco: "650.00" },
    { id: 8, titulo: "Absollus Alleogira", genero: "Feminino", score: "2", preco: "1240.00" },
    { id: 9, titulo: "Miss Dior", genero: "Feminino", score: "4.2", preco: "850.00" },
    { id: 10, titulo: "Jon Malone", genero: "Compartilhaveis", score: "4.8", preco: "844.00" },
    { id: 11, titulo: "Penhalignos", genero: "Compartilhaveis", score: "3.3", preco: "1201.00" },
    { id: 12, titulo: "Calvin Klein", genero: "Compartilhaveis", score: "4.1", preco: "499.00" },
    { id: 13, titulo: "Kayali Santal", genero: "Compartilhaveis", score: "2.1", preco: "349.00" },
    { id: 14, titulo: "Echo in Brazil", genero: "Compartilhaveis", score: "4.4", preco: "221.00" },
    { id: 15, titulo: "Issey Miake", genero: "Compartilhaveis", score: "4.4", preco: "499.00" },
]

/**
 * Retorna todos os perfumes que estao na lista
 */

app.get("/perfumes", (req, res) => {
    res.json(perfumes)
})

/**
 * Retorna um perfume em especifico com id
 * caso nao encontre no banco de dados
 * ira tratar o erro mostrando uma 
 * mensagem para o usuario
 */

app.get("/perfumes/:id", (req, res) => {
    const perfume = perfumes.find(perfume => perfume.id === parseInt(req.params.id));
    if (!perfume) return res.status(404).json({ error: "O perfume informado nao foi encontrado" })
    res.json(perfume)
})

/**
 * Buscar os perfumes por genero
 */

app.get("/perfumes/genero/:genero", (req, res) => {
    const genero = req.params.genero.toLowerCase();
    const filtrar = perfumes.filter(perfume => perfume.genero.toLowerCase() === genero);
    if (filtrar.length === 0) return res.status(404).json({ error: "Nenhum perfume com esse genero encontrado" })
    res.json(filtrar)
})

/**
 * Criar um novo perfume 
 */

app.post("/perfumes", (req, res) => {
    const { titulo, genero, score, preco } = req.body;
    /**
     * Fazer a verificacao se o perfume ja existe em banco
     */
    const existente = perfumes.find(perfume => perfume.titulo.toLowerCase() === titulo.toLowerCase() && perfume.genero.toLowerCase() === genero.toLowerCase());
    if (existente) {
        return res.status(400).json({ error: "O perfume informado ja existe em banco" })
    }

    const novoPerfume = {
        id: perfumes.length + 1,
        titulo,
        genero,
        score,
        preco
    };
    perfumes.push(novoPerfume);
    res.status(201).json(novoPerfume)
})

/**
 * Atualizar os dados do perfume por id
 */

app.put("/perfumes/:id", (req, res) => {
    const perfume = perfumes.find(perfume => perfume.id === parseInt(req.params.id));
    if (!perfume) return res.status(404).json({ error: "Perfume informado nao encontrado" })

    const { titulo, genero, score, preco } = req.body;
    if (titulo) perfume.titulo = titulo;
    if (genero) perfume.genero = genero;
    if (score) perfume.score = score;
    if (preco) perfume.preco = preco;

    res.json(perfume)
})


/**
 * Excluir um perfume por id
 */

app.delete("/perfumes/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const perfume = perfumes.find(perfume => perfume.id === id);
    if (!perfume) {
        return res.status(404).json({ error: "O perfume informado nao foi encontrado" })
    }
    perfume.ativo = false;
    res.json({ message: "Perfume excluido com suscesso", perfume })
})


app.listen(port, () => {
    console.log("Servidor rodando na porta 3001");
});