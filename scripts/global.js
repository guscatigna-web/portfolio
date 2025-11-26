
/* =========================================
   1. BOTAO TEMA ESCURO
   ========================================= */

const botaoTema = document.createElement('button');
botaoTema.innerText = "Tema Escuro 🌙";
botaoTema.classList.add('botao');
botaoTema.style.position = "fixed";
botaoTema.style.bottom = "20px";
botaoTema.style.right = "20px";
document.body.appendChild(botaoTema);


function carregarTema() {
    
    const temaSalvo = localStorage.getItem('tema');

    if (temaSalvo === 'escuro') {
        document.body.classList.add('modo-escuro');
        botaoTema.innerText = "Tema Claro ☀️"; 

    } else {
        document.body.classList.remove('modo-escuro');
        botaoTema.innerText = "Tema Escuro 🌙";
    }
}

carregarTema();

setTimeout(() => {
    document.body.classList.add('com-transicao');
}, 100);

botaoTema.addEventListener('click', () => {
    
    document.body.classList.toggle('modo-escuro');

    if (document.body.classList.contains('modo-escuro')) {
        localStorage.setItem('tema', 'escuro');
        botaoTema.innerText = "Tema Claro ☀️";

    } else {
        localStorage.setItem('tema', 'claro');
        botaoTema.innerText = "Tema Escuro 🌙";
    }
});

/* =========================================
   2. SAUDACAO DINAMICA
   ========================================= */
function atualizarSaudacao() {
   
    const elementoSaudacao = document.getElementById('mensagem-saudacao');

    if (!elementoSaudacao) {
        return;
    }

    const agora = new Date();
    const horas = agora.getHours();

    let textoSaudacao = "";

    if (horas >= 5 && horas < 12) {
        textoSaudacao = "Bom dia";

    } else if (horas >= 12 && horas < 18) {
        textoSaudacao = "Boa tarde";

    } else {
        textoSaudacao = "Boa noite";
    }

    elementoSaudacao.innerText = textoSaudacao;
}

atualizarSaudacao();