/*
    ============================================================
    script.js – A LÓGICA DO SITE

    Partes:
      0. Funções de ajuda
      1. Idioma (DE / EN / PT)
      2. Tema claro / escuro
      3. Menu do telemóvel e link ativo
      4. Projetos (cartões, filtro, janela de detalhes)
      5. Rede interativa
      6. Terminal
      7. Percurso
      8. Animações ao fazer scroll
      9. Pequenas coisas (ano, botão topo)

    Os dados (textos, projetos...) vêm do daten.js, que é carregado
    antes deste ficheiro. Por isso aqui podemos usar PROJEKTE, NETZWERK...
    ============================================================
*/


/* ========== 0. FUNÇÕES DE AJUDA ========== */

// A língua atual. "let" porque vai mudar.
let sprache = "de";

// t() escolhe o texto na língua atual.
// Exemplo: t({ de: "Hallo", en: "Hello" }) → "Hello" se a língua for EN.
// Se faltar uma tradução, usa o alemão (o "??" significa "se for vazio, usa isto").
function t(obj) {
    return obj[sprache] ?? obj.de;
}

// el() cria um elemento HTML com uma classe e um texto.
// Usamos textContent (e NÃO innerHTML) para o texto: assim, mesmo que
// alguém escreva "<script>" no terminal, aparece só como texto.
// Isto protege contra um ataque chamado XSS.
function el(tag, klasse, text) {
    const e = document.createElement(tag);
    if (klasse) e.className = klasse;
    if (text !== undefined) e.textContent = text;
    return e;
}



// speichere() e lade(): guardar e ler no localStorage com segurança.
// Em modo privado ou dentro de algumas páginas o browser pode recusar
// o localStorage e dar um erro. try/catch "apanha" esse erro, e o site
// continua a funcionar (só não se lembra da escolha).
function speichere(key, wert) {
    try { localStorage.setItem(key, wert); } catch (e) {}
}
function lade(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
}


/* ========== 1. IDIOMA ========== */

// Guardamos os textos alemães que já estão no HTML.
// Assim o alemão só está escrito num sítio: o index.html.
const deutscheTexte = {};
const deutscheAlts = {};

document.querySelectorAll("[data-i18n], [data-i18n-html]").forEach(function (e) {
    const key = e.dataset.i18n || e.dataset.i18nHtml;
    deutscheTexte[key] = e.innerHTML.trim();
});
document.querySelectorAll("[data-i18n-alt]").forEach(function (e) {
    deutscheAlts[e.dataset.i18nAlt] = e.alt;
});

function setzeSprache(neu) {
    sprache = neu;
    speichere("sprache", neu);

    // <html lang="..."> ajuda o Google e os leitores de ecrã a pronunciar bem.
    document.documentElement.lang = neu;

    const dict = neu === "de" ? deutscheTexte : TEXTE[neu];

    // Textos simples
    document.querySelectorAll("[data-i18n]").forEach(function (e) {
        const text = dict[e.dataset.i18n];
        if (text) e.innerHTML = text;   // innerHTML aqui é seguro: o texto é nosso, não do visitante.
    });
    // Textos com HTML lá dentro (ex. <code>)
    document.querySelectorAll("[data-i18n-html]").forEach(function (e) {
        const text = dict[e.dataset.i18nHtml];
        if (text) e.innerHTML = text;
    });
    // Texto alternativo das imagens
    document.querySelectorAll("[data-i18n-alt]").forEach(function (e) {
        const key = e.dataset.i18nAlt;
        e.alt = neu === "de" ? deutscheAlts[key] : (TEXTE[neu][key] || deutscheAlts[key]);
    });

    // Botões DE/EN/PT: marcar o ativo
    document.querySelectorAll("[data-lang]").forEach(function (b) {
        b.setAttribute("aria-pressed", b.dataset.lang === neu);
    });

    document.getElementById("terminal-input").setAttribute("aria-label", t(UI.befehl));
    document.querySelector(".dialog-zu").setAttribute("aria-label", t(UI.schliessen));

    // As partes criadas pelo JS têm de ser desenhadas de novo na língua nova.
    zeichneProjekte();
    zeichneWerdegang();
    document.querySelectorAll(".geraet").forEach(function (g) {
        g.setAttribute("aria-label", t(NETZWERK[g.dataset.geraet].name));
    });
    if (aktivesGeraet) zeigeGeraet(aktivesGeraet);
}

document.querySelectorAll("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () {
        setzeSprache(b.dataset.lang);
    });
});

// Língua inicial: a que o visitante escolheu antes; senão a do browser; senão alemão.
function startSprache() {
    const gespeichert = lade("sprache");
    if (gespeichert) return gespeichert;
    const browser = navigator.language.slice(0, 2);   // "pt-PT" → "pt"
    return ["de", "en", "pt"].includes(browser) ? browser : "de";
}


/* ========== 2. TEMA CLARO / ESCURO ========== */

// O tema inicial já foi escolhido no <head> (para não piscar).
// Aqui só tratamos do botão.
const themeButton = document.querySelector(".theme-button");

function wechsleTheme() {
    const html = document.documentElement;
    const neu = html.dataset.theme === "dark" ? "light" : "dark";
    html.dataset.theme = neu;                 // o CSS reage a [data-theme="light"]
    speichere("theme", neu);       // lembrar para a próxima visita
}

themeButton.addEventListener("click", wechsleTheme);


/* ========== 3. MENU DO TELEMÓVEL E LINK ATIVO ========== */

const menuButton = document.querySelector(".menu-button");
const nav = document.getElementById("hauptmenu");
const navLinks = nav.querySelectorAll("a");

menuButton.addEventListener("click", function () {
    const offen = nav.classList.toggle("offen");
    menuButton.setAttribute("aria-expanded", offen);
});

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        nav.classList.remove("offen");
        menuButton.setAttribute("aria-expanded", false);
    });
});

// IntersectionObserver: avisa quando uma secção passa pelo meio do ecrã.
const navBeobachter = new IntersectionObserver(function (eintraege) {
    eintraege.forEach(function (eintrag) {
        if (!eintrag.isIntersecting) return;
        navLinks.forEach(function (link) {
            link.classList.toggle("aktiv", link.getAttribute("href") === "#" + eintrag.target.id);
        });
    });
}, { rootMargin: "-50% 0px -50% 0px" });

document.querySelectorAll("main section[id]").forEach(function (s) {
    navBeobachter.observe(s);
});


/* ========== 4. PROJETOS ========== */

const projektListe = document.getElementById("projekt-liste");
const dialog = document.getElementById("projekt-dialog");
const dialogInhalt = document.getElementById("dialog-inhalt");
let aktiverFilter = "alle";

function zeichneProjekte() {
    projektListe.innerHTML = "";   // apagar os cartões antigos

    PROJEKTE.forEach(function (p) {
        const li = el("li", "projekt-karte reveal sichtbar");
        li.dataset.art = p.art;
        li.hidden = aktiverFilter !== "alle" && aktiverFilter !== p.art;

        // O cartão inteiro é um <button>: funciona com rato, teclado e toque.
        const btn = el("button", "projekt-button");
        btn.type = "button";

        const kopf = el("div", "projekt-kopf");
        // Selos: tipo (Praktikum/Homelab) e, se for o caso, "Aktuell am Lernen".
        const badges = el("span", "badges");
        if (p.aktuell) badges.append(el("span", "badge badge-aktuell", t(UI.aktuell)));
        badges.append(el("span", "badge badge-" + p.art, t(UI[p.art])));
        kopf.append(el("span", "projekt-icon", p.icon), badges);

        const tags = el("ul", "tags");
        p.tags.forEach(function (tag) { tags.append(el("li", "", tag)); });

        btn.append(kopf, el("h3", "", t(p.titel)), el("p", "", t(p.kurz)), tags, el("span", "mehr", t(UI.mehr)));
        btn.addEventListener("click", function () { oeffneProjekt(p); });

        li.append(btn);
        projektListe.append(li);
    });
}

function oeffneProjekt(p) {
    dialogInhalt.innerHTML = "";

    const kopf = el("div", "dialog-kopf");
    kopf.append(el("span", "projekt-icon gross", p.icon));
    const h = el("h3", "", t(p.titel));
    h.id = "dialog-titel";
    kopf.append(h);
    dialogInhalt.append(kopf);

    // Pequena função para criar um bloco "título + texto"
    function block(titel, text) {
        const d = el("div", "dialog-block");
        d.append(el("h4", "", titel), el("p", "", text));
        dialogInhalt.append(d);
    }

    block("🎯 " + t(UI.ziel), t(p.ziel));

    // "O que já fiz" e "o que ainda quero aprender" lado a lado.
    // Mostra honestamente onde estás e para onde queres ir.
    function liste(texte) {
        const ul = el("ul", "lernziele");
        texte.forEach(function (x) { ul.append(el("li", "", x)); });
        return ul;
    }
    const paar = el("div", "dialog-paar");
    const gemacht = el("div", "dialog-block gelernt");
    gemacht.append(el("h4", "", "✅ " + t(UI.gemacht)), liste(t(p.schritte)));
    const lernen = el("div", "dialog-block lernen");
    lernen.append(el("h4", "", "📚 " + t(UI.lernen)), liste(t(p.lernen)));
    paar.append(gemacht, lernen);

    if (p.code) {
        const c = el("div", "dialog-block");
        const pre = el("pre", "code");
        pre.append(el("code", "", p.code));
        c.append(el("h4", "", "⌨️ " + t(UI.code)), pre);
        dialogInhalt.append(c);
    }

    if (p.bilder) {
        const g = el("div", "dialog-bilder");
        p.bilder.forEach(function (src) {
            const img = el("img");
            img.src = src;
            img.alt = t(p.titel);
            img.loading = "lazy";
            g.append(img);
        });
        dialogInhalt.append(g);
    }

    // O par fica no fim, depois do código e das imagens.
    dialogInhalt.append(paar);

    dialog.showModal();
}

dialog.querySelector(".dialog-zu").addEventListener("click", function () { dialog.close(); });
// Clicar fora da janela (no fundo escuro) também fecha.
dialog.addEventListener("click", function (e) {
    if (e.target === dialog) dialog.close();
});

// Filtros
document.querySelectorAll("[data-filter]").forEach(function (b) {
    b.addEventListener("click", function () {
        aktiverFilter = b.dataset.filter;
        document.querySelectorAll("[data-filter]").forEach(function (x) {
            x.classList.toggle("aktiv", x === b);
        });
        projektListe.querySelectorAll("li.projekt-karte").forEach(function (li) {
            li.hidden = aktiverFilter !== "alle" && aktiverFilter !== li.dataset.art;
        });
    });
});


/* ========== 5. REDE INTERATIVA ========== */

const netzInfo = document.getElementById("netz-info");
let aktivesGeraet = null;

function zeigeGeraet(id) {
    aktivesGeraet = id;
    const g = NETZWERK[id];

    // Destacar o aparelho escolhido e as linhas ligadas a ele
    document.querySelectorAll(".geraet").forEach(function (x) {
        x.classList.toggle("aktiv", x.dataset.geraet === id);
        x.setAttribute("aria-pressed", x.dataset.geraet === id);
    });
    document.querySelectorAll(".leitungen line").forEach(function (l) {
        l.classList.toggle("aktiv", l.dataset.von === id || l.dataset.zu === id);
    });

    netzInfo.innerHTML = "";
    const kopf = el("div", "netz-kopf");
    kopf.append(el("h3", "", t(g.name)), el("span", "badge", t(UI.osi) + " " + g.osi));
    netzInfo.append(kopf);

    netzInfo.append(el("h4", "", t(UI.funktion)), el("p", "", t(g.funktion)));

    netzInfo.append(el("h4", "", t(UI.konfig)));
    const pre = el("pre", "code klein");
    pre.append(el("code", "", g.konfig.join("\n")));
    netzInfo.append(pre);

    netzInfo.append(el("h4", "", "💡 " + t(UI.gelernt)), el("p", "", t(g.gelernt)));
}

document.querySelectorAll(".geraet").forEach(function (g) {
    const id = g.dataset.geraet;
    g.setAttribute("aria-label", t(NETZWERK[id].name));
    g.addEventListener("click", function () { zeigeGeraet(id); });
    // Teclado: Enter ou Espaço "clicam" no aparelho, como num botão normal.
    g.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            zeigeGeraet(id);
        }
    });
});


/* ========== 6. TERMINAL ========== */

const ausgabe = document.getElementById("terminal-ausgabe");
const form = document.getElementById("terminal-form");
const input = document.getElementById("terminal-input");
const verlauf = [];          // histórico de comandos (seta ↑ / ↓)
let verlaufPos = 0;

// Escreve uma linha no terminal. A cor depende do início da linha.
function schreibe(text, klasse) {
    let k = klasse || "";
    if (!k && text.startsWith("[+]")) k = "ok";
    if (!k && text.startsWith("#")) k = "kommentar";
    ausgabe.append(el("div", "zeile " + k, text));
    ausgabe.scrollTop = ausgabe.scrollHeight;   // descer até ao fim
}

// Procura um comando pelo nome OU por um dos seus aliases.
function findeBefehl(name) {
    for (const key in TERMINAL.befehle) {
        const b = TERMINAL.befehle[key];
        if (key === name || b.aliases.includes(name)) return { key: key, befehl: b };
    }
    return null;
}

function fuehreAus(eingabe) {
    const roh = eingabe.trim();
    schreibe("PS C:\\Francisco> " + roh, "befehl");
    if (!roh) return;

    verlauf.push(roh);
    verlaufPos = verlauf.length;

    // Separar o comando dos argumentos: "lang en" → ["lang", "en"]
    const teile = roh.toLowerCase().split(/\s+/);
    const name = teile[0];
    const arg = teile[1];

    // Comandos especiais (fazem algo, não só mostram texto)
    if (name === "cls" || name === "clear") {
        ausgabe.innerHTML = "";
        return;
    }
    if (name === "lang" || name === "sprache" || name === "idioma") {
        if (["de", "en", "pt"].includes(arg)) {
            setzeSprache(arg);
            schreibe("[+] " + arg.toUpperCase());
        } else {
            schreibe("lang de | lang en | lang pt", "kommentar");
        }
        return;
    }
    if (name === "theme") {
        wechsleTheme();
        schreibe("[+] " + document.documentElement.dataset.theme);
        return;
    }
    if (name === "get-date" || name === "date") {
        schreibe(new Date().toLocaleString(sprache === "pt" ? "pt-PT" : sprache === "en" ? "en-GB" : "de-CH"));
        return;
    }

    const gefunden = findeBefehl(name);
    if (!gefunden) {
        schreibe(t(TERMINAL.unbekannt).replace("{x}", roh), "fehler");
        return;
    }

    t(gefunden.befehl).forEach(function (zeile) {
        if (zeile === "{projekte}") {
            // Lista de projetos tirada do daten.js
            PROJEKTE.forEach(function (p) { schreibe("[+] " + p.icon + " " + t(p.titel)); });
        } else {
            schreibe(zeile.replaceAll("{ziel}", arg || "franciscoribeiro-it.ch"));
        }
    });
}

form.addEventListener("submit", function (e) {
    e.preventDefault();          // não recarregar a página
    fuehreAus(input.value);
    input.value = "";
});

// Setas ↑ ↓ para repetir comandos anteriores, como num terminal real.
input.addEventListener("keydown", function (e) {
    if (e.key === "ArrowUp" && verlaufPos > 0) {
        verlaufPos--;
        input.value = verlauf[verlaufPos];
        e.preventDefault();
    } else if (e.key === "ArrowDown") {
        verlaufPos = Math.min(verlaufPos + 1, verlauf.length);
        input.value = verlauf[verlaufPos] || "";
        e.preventDefault();
    }
});

// Clicar em qualquer sítio do terminal põe o cursor no campo de escrita.
document.querySelector(".terminal-fenster").addEventListener("click", function () {
    input.focus({ preventScroll: true });
});

// Botões de atalho
document.querySelectorAll("#befehl-chips button").forEach(function (b) {
    b.addEventListener("click", function () {
        fuehreAus(b.textContent);
    });
});


/* ========== 7. PERCURSO ========== */

function zeichneWerdegang() {
    const liste = document.getElementById("zeitleiste");
    liste.innerHTML = "";
    WERDEGANG.forEach(function (w) {
        const li = el("li", "zeit-eintrag reveal sichtbar " + w.typ);
        li.append(el("p", "zeit", w.zeit), el("h3", "", t(w.titel)));
        if (w.ort) li.append(el("p", "ort", w.ort));
        if (t(w.text)) li.append(el("p", "", t(w.text)));
        liste.append(li);
    });
}

/* ========== 8. ANIMAÇÕES AO FAZER SCROLL ========== */

// Os elementos com a classe "reveal" começam invisíveis (ver CSS).
// Quando entram no ecrã, recebem "sichtbar" e aparecem suavemente.
const revealBeobachter = new IntersectionObserver(function (eintraege) {
    eintraege.forEach(function (eintrag) {
        if (eintrag.isIntersecting) {
            eintrag.target.classList.add("sichtbar");
            revealBeobachter.unobserve(eintrag.target);   // só uma vez
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll(".abschnitt > *").forEach(function (e) {
    e.classList.add("reveal");
    revealBeobachter.observe(e);
});


/* ========== 9. PEQUENAS COISAS ========== */

document.getElementById("jahr").textContent = new Date().getFullYear();

const nachOben = document.querySelector(".nach-oben");
const kopfzeile = document.querySelector(".kopf");
window.addEventListener("scroll", function () {
    nachOben.classList.toggle("sichtbar", window.scrollY > 600);
    kopfzeile.classList.toggle("gescrollt", window.scrollY > 20);   // header com sombra
}, { passive: true });


/* ========== ARRANQUE ========== */

// Tudo pronto: escolher a língua (isto também desenha projetos, percurso e diário)
setzeSprache(startSprache());

// Mensagem de boas-vindas no terminal
t(TERMINAL.willkommen).forEach(function (z) { schreibe(z, "kommentar"); });
