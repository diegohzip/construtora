// IMPORTS
const express = require('express');
const path = require('path');

// CRIA APP EXPRESS
const app = express();
const PORT = 3000;

// TEMPLATE ENGINE
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// PASTA PUBLICA
app.use(express.static(path.join(__dirname, 'public')));


// ================= ROTAS =================

// HOME
app.get('/', (req, res) => {
    res.render('home');
});

// SOBRE
app.get('/sobre', (req, res) => {
    res.render('sobre');
});

// PROJETOS
app.get('/projetos', (req, res) => {

const projetos = [
{
titulo: "Residencial Aurora",
local: "Sombrio - SC",
categoria: "Residencial",
descricaoCurta: "Edifício moderno com acabamento premium.",
descricaoCompleta: "Projeto residencial completo com áreas comuns planejadas, garagem ampla, fachada contemporânea e soluções sustentáveis.",
fotos: [
"https://picsum.photos/800/500?1",
"https://picsum.photos/800/500?2",
"https://picsum.photos/800/500?3"
]
},
{
titulo: "Centro Comercial Atlas",
local: "Araranguá - SC",
categoria: "Comercial",
descricaoCurta: "Centro comercial estratégico.",
descricaoCompleta: "Complexo comercial com salas modulares, estacionamento e estrutura moderna para empresas.",
fotos: [
"https://picsum.photos/800/500?4"
]
}
];

// garante 8 itens simulados
while(projetos.length < 8){
projetos.push({...projetos[0], titulo:"Projeto "+(projetos.length+1)});
}

res.render('projetos',{ projetos });

});


// INICIA SERVIDOR
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
