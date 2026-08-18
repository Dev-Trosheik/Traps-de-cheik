const express = require('express');
const fs = require('fs');
const app = express();

// Lê o arquivo TXT local automaticamente
const conteudo = fs.readFileSync('palavras.txt', 'utf8');
const palavras = conteudo.split(/\s+/).filter(Boolean);

app.get('/palavras', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5000;
    const start = (page - 1) * limit;
    res.json(palavras.slice(start, start + limit));
});

app.listen(process.env.PORT || 3000);
