/*
    ============================================================
    VERSÃO CORRIGIDA – comentários em português para aprenderes.

    O script antigo tinha duas funções com alert(), mas nenhuma era
    chamada, por isso não faziam nada. Uma função só corre quando
    alguém a chama, por exemplo: zeigeNachricht();

    Este script faz 4 coisas úteis:
      1. Abre e fecha o menu no telemóvel (botão ☰)
      2. Destaca no menu a secção que está no ecrã
      3. Mostra o botão "voltar ao topo" quando desces
      4. Escreve o ano atual no footer

    Como o <script> tem "defer" no HTML, este código só corre depois
    de a página estar toda carregada. Por isso podemos procurar os
    elementos logo aqui em cima.
    ============================================================
*/


// ---------- 1. MENU DO TELEMÓVEL ----------

// querySelector procura o PRIMEIRO elemento que bate com o seletor CSS.
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("nav");

// addEventListener: "quando acontecer um clique, corre esta função".
menuButton.addEventListener("click", function () {
    // classList.toggle põe a classe se não existe, e tira se existe.
    // Devolve true se a classe ficou posta.
    const estaAberto = nav.classList.toggle("offen");

    // Atualizamos aria-expanded para os leitores de ecrã saberem o estado.
    menuButton.setAttribute("aria-expanded", estaAberto);
});

// Quando se clica num link do menu, fechamos o menu (no telemóvel).
// querySelectorAll devolve TODOS os elementos; forEach percorre-os um a um.
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        nav.classList.remove("offen");
        menuButton.setAttribute("aria-expanded", false);
    });
});


// ---------- 2. DESTACAR A SECÇÃO ATUAL NO MENU ----------

// IntersectionObserver "vigia" elementos e avisa quando entram ou saem do ecrã.
// rootMargin "-50% 0px -50% 0px" significa: conta como visível a secção
// que está a passar pela linha do MEIO do ecrã.
const observador = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) {
            const id = entrada.target.id;

            navLinks.forEach(function (link) {
                // O link fica "aktiv" se o seu href for "#" + id da secção.
                const ehEste = link.getAttribute("href") === "#" + id;
                link.classList.toggle("aktiv", ehEste);
            });
        }
    });
}, { rootMargin: "-50% 0px -50% 0px" });

// Pedimos ao observador para vigiar todas as secções com id.
document.querySelectorAll("section[id]").forEach(function (secao) {
    observador.observe(secao);
});


// ---------- 3. BOTÃO "VOLTAR AO TOPO" ----------

const botaoTopo = document.querySelector(".nach-oben");

// O evento "scroll" acontece sempre que a página se move.
window.addEventListener("scroll", function () {
    // window.scrollY = quantos píxeis já desceste.
    // Mostramos o botão depois de 600px.
    botaoTopo.classList.toggle("sichtbar", window.scrollY > 600);
});


// ---------- 4. ANO NO FOOTER ----------

// new Date().getFullYear() dá o ano atual, ex. 2026.
// textContent muda o texto dentro do elemento.
document.getElementById("jahr").textContent = new Date().getFullYear();
