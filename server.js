const express = require("express");
const path = require("path");

const app = express();

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.use(express.static(path.join(__dirname,"public")));





/* ================= PROJETOS ================= */

const projetos = [

    {
    titulo:"Pimenta Pastéis",
    local:"Sombrio - SC",
    descricaoCurta:"Reforma e modernização do espaço comercial.",
    descricaoCompleta:`Projeto de reforma e ambientação do Pimenta Pastéis em Sombrio/SC.
    
    O projeto contemplou reorganização do layout interno,
    modernização da fachada, melhoria da circulação
    e valorização da identidade visual do estabelecimento.
    
    A proposta priorizou conforto, iluminação adequada
    e melhor aproveitamento do espaço, criando um ambiente
    acolhedor, funcional e visualmente marcante.`,
    fotos:[
    "/images/pimenta/real.jpg",
    "/images/pimenta/real1.jpg",
    "/images/pimenta/real2.jpg",
    "/images/pimenta/real3.jpg",
    "/images/pimenta/pimenta-1.jpg",
    "/images/pimenta/pimenta-2.jpg",
    "/images/pimenta/pimenta-3.jpg",
    "/images/pimenta/pimenta-4.jpg",
    "/images/pimenta/pimenta-5.jpg",
    "/images/pimenta/pimenta-6.jpg",
    "/images/pimenta/ultima.jpg"
    ]
    },
    
    {
        titulo:"Residência Alto Padrão",
        local:"Projeto conceitual",
        descricaoCurta:"Residência moderna com fachada contemporânea.",
        descricaoCompleta:"Projeto conceitual residencial com foco em conforto, iluminação natural e estética contemporânea.",
        fotos:["https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop"]
        },
        
        {
        titulo:"Edifício Comercial",
        local:"Projeto conceitual",
        descricaoCurta:"Edifício comercial moderno.",
        descricaoCompleta:"Projeto comercial simulando fachada em vidro e estrutura moderna.",
        fotos:["https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1600&auto=format&fit=crop"]
        },
        
        {
        titulo:"Casa Minimalista",
        local:"Projeto conceitual",
        descricaoCurta:"Casa minimalista com linhas retas.",
        descricaoCompleta:"Projeto residencial minimalista focado em funcionalidade e design limpo.",
        fotos:["https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1600&auto=format&fit=crop"]
        },
        
        {
        titulo:"Condomínio Residencial",
        local:"Projeto conceitual",
        descricaoCurta:"Conjunto residencial planejado.",
        descricaoCompleta:"Simulação de condomínio com integração paisagística e áreas comuns.",
        fotos:["https://images.unsplash.com/photo-1564013799919-ab600027ffc6?q=80&w=1600&auto=format&fit=crop"]
        },
        
        {
        titulo:"Loja Comercial",
        local:"Projeto conceitual",
        descricaoCurta:"Projeto de loja moderna.",
        descricaoCompleta:"Projeto comercial com fachada moderna e vitrine ampla.",
        fotos:["https://images.unsplash.com/photo-1555529771-7888783a18d3?q=80&w=1600&auto=format&fit=crop"]
        },
        
        {
        titulo:"Sobrado Contemporâneo",
        local:"Projeto conceitual",
        descricaoCurta:"Sobrado com varanda e iluminação natural.",
        descricaoCompleta:"Projeto residencial simulando sobrado contemporâneo.",
        fotos:["https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=1600&auto=format&fit=crop"]
        },
        
        {
        titulo:"Prédio Residencial",
        local:"Projeto conceitual",
        descricaoCurta:"Edifício residencial multifamiliar.",
        descricaoCompleta:"Projeto conceitual simulando prédio residencial moderno.",
        fotos:["https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1600&auto=format&fit=crop"]
        }
        
    
    ];
    



/* ================= ROTAS ================= */

app.get("/",(req,res)=>{
res.render("home");
});

app.get("/sobre",(req,res)=>{
res.render("sobre");
});

app.get("/projetos",(req,res)=>{
res.render("projetos",{projetos});
});



/* ================= SERVIDOR ================= */

const PORT=3000;

app.listen(PORT,()=>{
console.log(`Servidor rodando em http://localhost:${PORT}`);
});
