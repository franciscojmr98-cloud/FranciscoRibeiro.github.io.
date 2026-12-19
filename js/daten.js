/*
    ============================================================
    daten.js – TODOS OS DADOS DO SITE (sem lógica)

    Aqui só há listas e objetos. O script.js lê-os e desenha o site.
    Se quiseres mudar um texto, é aqui.

    Formato das traduções: { de: "...", en: "...", pt: "..." }

    ⚠️ IMPORTANTE – HONESTIDADE:
    Os projetos foram escolhidos por ti (18.12.2026), mas os textos
    são uma BASE escrita por mim. Numa entrevista vão perguntar-te sobre cada projeto.
    Lê tudo, apaga o que não fizeste de verdade e escreve com as tuas
    palavras o que aconteceu. É melhor ter 3 projetos verdadeiros do
    que 8 inventados.
    ============================================================
*/


/* ---------- 1. TEXTOS FIXOS DA PÁGINA (EN e PT) ----------
   O alemão (DE) não está aqui: o script lê-o do próprio index.html.
   A chave (ex. "nav.projekte") é igual ao data-i18n do HTML. */

const TEXTE = {
    en: {
        "skip": "Skip to content",
        "nav.projekte": "Projects",
        "nav.netzwerk": "Network",
        "nav.terminal": "Terminal",
        "nav.werdegang": "Career",
        "nav.kontakt": "Contact",
        "hero.status": "Looking for an apprenticeship – summer 2027",
        "hero.rolle": "Future ICT specialist (Swiss EFZ apprenticeship)",
        "hero.text": "I am currently doing an IT internship at Typotex AG. I am passionate about system administration, networking and IT security.",
        "hero.btn.projekte": "My projects",
        "hero.btn.cv": "Download CV",
        "hero.btn.kontakt": "Contact",
        "hero.alt": "Portrait of Francisco Ribeiro",
        "fakt.efz": "First apprenticeship with distinction",
        "fakt.praktikum": "Start of IT internship",
        "fakt.sprachen": "Languages",
        "fakt.ziel": "Start of apprenticeship",
        "projekte.titel": "My projects",
        "projekte.intro": "What I am learning in my internship and in my own test lab. Click a project to see what I have already done and what I still want to learn.",
        "projekte.laufend": "<span aria-hidden=\"true\">🚧</span> <strong>This website is one of my projects itself.</strong> I keep working on it every day: with everything I learn in my internship and at home, it gets better step by step. <span class=\"version\">Version 3 · December 2026</span>",
        "filter.alle": "All",
        "filter.praktikum": "Internship",
        "filter.lab": "Home lab",
        "netz.titel": "A company network – interactive",
        "netz.intro": "This is how a typical small business network is built. Click a device to see its function, an example configuration and what I have learned about it.",
        "netz.drucker": "Printer",
        "netz.hinweis": "👆 Select a device in the network diagram.",
        "term.titel": "PowerShell terminal",
        "term.intro": "Get to know me on the command line. Type <code>help</code> or click a command.",
        "werdegang.titel": "My career",
        "werdegang.intro": "From a craft trade into IT – step by step.",
        "sprachen.titel": "Languages",
        "sprache.pt": "Portuguese",
        "sprache.de": "German",
        "sprache.en": "English",
        "sprache.es": "Spanish",
        "niveau.mutter": "Native language",
        "niveau.sehrgut": "Very good",
        "niveau.schule": "School level",
        "niveau.grund": "Basic",
        "staerken.titel": "Strengths",
        "staerke.1": "Good technical understanding",
        "staerke.2": "Eager to learn",
        "staerke.3": "Precise and independent work",
        "staerke.4": "Team player",
        "kontakt.titel": "Contact",
        "kontakt.text": "I would be happy to be invited for a trial day (Schnupperlehre) or an interview.",
        "kontakt.mail": "Send e-mail",
        "footer.gebaut": "Built by myself with HTML, CSS and JavaScript – no frameworks."
    },
    pt: {
        "skip": "Saltar para o conteúdo",
        "nav.projekte": "Projetos",
        "nav.netzwerk": "Rede",
        "nav.terminal": "Terminal",
        "nav.werdegang": "Percurso",
        "nav.kontakt": "Contacto",
        "hero.status": "À procura de aprendizagem – verão de 2027",
        "hero.rolle": "Futuro técnico de TIC (ICT-Fachmann EFZ)",
        "hero.text": "Neste momento faço um estágio de informática na Typotex AG. A minha paixão é a administração de sistemas, as redes e a segurança informática.",
        "hero.btn.projekte": "Os meus projetos",
        "hero.btn.cv": "Descarregar currículo",
        "hero.btn.kontakt": "Contacto",
        "hero.alt": "Retrato de Francisco Ribeiro",
        "fakt.efz": "Primeira formação com distinção",
        "fakt.praktikum": "Início do estágio de TI",
        "fakt.sprachen": "Línguas",
        "fakt.ziel": "Início da aprendizagem",
        "projekte.titel": "Os meus projetos",
        "projekte.intro": "O que aprendo no estágio e no meu próprio laboratório de testes. Clique num projeto para ver o que já fiz e o que ainda quero aprender.",
        "projekte.laufend": "<span aria-hidden=\"true\">🚧</span> <strong>Este site é, ele próprio, um dos meus projetos.</strong> Trabalho nele todos os dias: com tudo o que aprendo no estágio e em casa, fica melhor passo a passo. <span class=\"version\">Versão 3 · dezembro de 2026</span>",
        "filter.alle": "Todos",
        "filter.praktikum": "Estágio",
        "filter.lab": "Homelab",
        "netz.titel": "Uma rede de empresa – interativa",
        "netz.intro": "Assim é construída uma rede típica de uma pequena empresa. Clique num aparelho para ver a sua função, uma configuração de exemplo e o que aprendi sobre ele.",
        "netz.drucker": "Impressora",
        "netz.hinweis": "👆 Escolha um aparelho no esquema da rede.",
        "term.titel": "Terminal PowerShell",
        "term.intro": "Conheça-me pela linha de comandos. Escreva <code>help</code> ou clique num comando.",
        "werdegang.titel": "O meu percurso",
        "werdegang.intro": "Do trabalho manual para a informática – passo a passo.",
        "sprachen.titel": "Línguas",
        "sprache.pt": "Português",
        "sprache.de": "Alemão",
        "sprache.en": "Inglês",
        "sprache.es": "Espanhol",
        "niveau.mutter": "Língua materna",
        "niveau.sehrgut": "Muito bom",
        "niveau.schule": "Nível escolar",
        "niveau.grund": "Básico",
        "staerken.titel": "Pontos fortes",
        "staerke.1": "Boa compreensão técnica",
        "staerke.2": "Muita vontade de aprender",
        "staerke.3": "Trabalho preciso e autónomo",
        "staerke.4": "Espírito de equipa",
        "kontakt.titel": "Contacto",
        "kontakt.text": "Terei todo o gosto em ser convidado para um dia de experiência (Schnupperlehre) ou uma entrevista.",
        "kontakt.mail": "Enviar e-mail",
        "footer.gebaut": "Feito por mim com HTML, CSS e JavaScript – sem frameworks."
    }
};


/* ---------- 2. PEQUENOS TEXTOS USADOS PELO SCRIPT ----------
   Rótulos que o script.js escreve dentro dos cartões e janelas. */

const UI = {
    ziel:        { de: "Ziel",                    en: "Goal",                     pt: "Objetivo" },
    gemacht:     { de: "Das habe ich schon gemacht", en: "What I have already done", pt: "O que já fiz" },
    lernen:      { de: "Das möchte ich noch lernen", en: "What I still want to learn", pt: "O que ainda quero aprender" },
    gelernt:     { de: "Das habe ich gelernt",    en: "What I learned",           pt: "O que aprendi" },
    code:        { de: "Beispiel-Code",           en: "Code example",             pt: "Exemplo de código" },
    mehr:        { de: "Details ansehen →",       en: "View details →",           pt: "Ver detalhes →" },
    praktikum:   { de: "Praktikum",               en: "Internship",               pt: "Estágio" },
    lab:         { de: "Homelab",                 en: "Home lab",                 pt: "Homelab" },
    aktuell:     { de: "Aktuell am Lernen",       en: "Currently learning",       pt: "A aprender agora" },
    funktion:    { de: "Funktion",                en: "Function",                 pt: "Função" },
    konfig:      { de: "Konfiguration (Beispiel)", en: "Configuration (example)", pt: "Configuração (exemplo)" },
    osi:         { de: "OSI-Schicht",             en: "OSI layer",                pt: "Camada OSI" },
    schliessen:  { de: "Schliessen",              en: "Close",                    pt: "Fechar" },
    befehl:      { de: "Befehl eingeben",         en: "Enter command",            pt: "Escrever comando" }
};


/* ---------- 3. PROJETOS ----------
   Só ficam os projetos que fizeste ou estás a fazer DE VERDADE (18.12.2026).
   art: "praktikum" (no estágio) ou "lab" (em casa, a aprender).
   aktuell: true → mostra o selo "Aktuell am Lernen" (estás a meio).
   bilder: opcional. Para pôr capturas de ecrã:
     1. guarda a imagem em bilder/projekte/  (ex.: hyperv-1.png)
     2. escreve aqui: bilder: ["bilder/projekte/hyperv-1.png"]
     ⚠️ Nada de nomes de clientes, palavras-passe ou dados da empresa nos prints!
   ✏️ Os passos são gerais: ajusta-os ao que fazes exatamente. */

const PROJEKTE = [
    {
        id: "arbeitsplatz",
        icon: "🧰",
        art: "praktikum",
        tags: ["Windows 11", "Domäne", "Software", "Support"],
        titel:   { de: "Arbeitsplätze einrichten", en: "Setting up workstations", pt: "Preparar postos de trabalho" },
        kurz:    { de: "Computer und Notebooks für Mitarbeitende vorbereiten.", en: "Preparing computers and laptops for employees.", pt: "Preparar computadores e portáteis para colaboradores." },
        ziel:    { de: "Ein neues Gerät soll einsatzbereit an den Benutzer übergeben werden.", en: "A new device should be handed over to the user ready to work.", pt: "Entregar um aparelho novo ao utilizador, pronto a usar." },
        schritte: {
            de: ["Gerät anschliessen und Windows einrichten", "Gerät in die Firmendomäne aufnehmen", "Treiber, Updates und alle benötigten Programme installieren", "Benutzerkonto einrichten und testen", "Gerät an den Benutzer übergeben"],
            en: ["Connect the device and set up Windows", "Join the device to the company domain", "Install drivers, updates and all required programs", "Set up and test the user account", "Hand the device over to the user"],
            pt: ["Ligar o aparelho e configurar o Windows", "Juntar o aparelho ao domínio da empresa", "Instalar drivers, atualizações e todos os programas necessários", "Criar e testar a conta do utilizador", "Entregar o aparelho ao utilizador"]
        },
        lernen: {
            de: ["Geräte automatisch einrichten (Windows Autopilot, Intune)"],
            en: ["Set up devices automatically (Windows Autopilot, Intune)"],
            pt: ["Preparar aparelhos automaticamente (Windows Autopilot, Intune)"]
        }
    },
    {
        id: "recovery",
        icon: "💿",
        art: "praktikum",
        tags: ["Windows 11", "USB-Boot", "Surface"],
        titel:   { de: "Windows 11 & Surface Recovery", en: "Windows 11 & Surface recovery", pt: "Windows 11 e recuperação Surface" },
        kurz:    { de: "Saubere Neuinstallation und Wiederherstellung von Geräten.", en: "Clean reinstallation and recovery of devices.", pt: "Reinstalação limpa e recuperação de aparelhos." },
        ziel:    { de: "Defekte oder alte Systeme wieder sauber zum Laufen bringen.", en: "Get broken or old systems running cleanly again.", pt: "Pôr sistemas avariados ou antigos a funcionar de forma limpa." },
        schritte: {
            de: ["Bootfähigen USB-Stick erstellen (Media Creation Tool / Surface-Image)", "Vom USB-Stick starten und Windows neu installieren", "Treiber und Updates installieren", "Funktion prüfen"],
            en: ["Create a bootable USB stick (Media Creation Tool / Surface image)", "Boot from the USB stick and reinstall Windows", "Install drivers and updates", "Check that everything works"],
            pt: ["Criar uma pen USB de arranque (Media Creation Tool / imagem Surface)", "Arrancar pela pen e reinstalar o Windows", "Instalar drivers e atualizações", "Verificar se tudo funciona"]
        },
        lernen: {
            de: ["Windows-Installationen über das Netzwerk verteilen"],
            en: ["Deploy Windows over the network"],
            pt: ["Instalar o Windows pela rede"]
        }
    },
    {
        id: "backup",
        icon: "💾",
        art: "praktikum",
        tags: ["Backup", "Kontrolle", "Verantwortung"],
        titel:   { de: "Backup-Kontrolle", en: "Backup monitoring", pt: "Controlo de backups" },
        kurz:    { de: "Im Praktikum bin ich für die Kontrolle der Backups verantwortlich.", en: "In my internship I am responsible for checking the backups.", pt: "No estágio sou responsável por controlar os backups." },
        ziel:    { de: "Sicherstellen, dass die Daten der Firma jeden Tag gesichert sind.", en: "Make sure the company's data is backed up every day.", pt: "Garantir que os dados da empresa ficam guardados todos os dias." },
        schritte: {
            de: ["Backup-Berichte regelmässig prüfen", "Fehler und Warnungen erkennen", "Probleme melden und nachverfolgen"],
            en: ["Check the backup reports regularly", "Spot errors and warnings", "Report problems and follow them up"],
            pt: ["Verificar os relatórios de backup com regularidade", "Detetar erros e avisos", "Comunicar problemas e acompanhá-los"]
        },
        lernen: {
            de: ["Wiederherstellung von Daten selbst testen", "3-2-1-Regel: 3 Kopien, 2 Medien, 1 extern"],
            en: ["Test restoring data myself", "3-2-1 rule: 3 copies, 2 media, 1 off-site"],
            pt: ["Testar eu próprio a recuperação de dados", "Regra 3-2-1: 3 cópias, 2 suportes, 1 fora"]
        }
    },
    {
        id: "mfa",
        icon: "🛡️",
        art: "praktikum",
        tags: ["MFA", "IT-Sicherheit", "Support"],
        titel:   { de: "IT-Sicherheit: MFA", en: "IT security: MFA", pt: "Segurança: MFA" },
        kurz:    { de: "Erfahrung mit mehrstufiger Authentifizierung (MFA).", en: "Experience with multi-factor authentication (MFA).", pt: "Experiência com autenticação multifator (MFA)." },
        ziel:    { de: "Konten schützen: Ein Passwort allein reicht heute nicht mehr.", en: "Protect accounts: a password alone is no longer enough.", pt: "Proteger contas: hoje uma palavra-passe sozinha já não chega." },
        schritte: {
            de: ["MFA für Benutzer einrichten", "Benutzer bei der Einrichtung der Authenticator-App unterstützen", "Hilfe bei Problemen, z. B. bei einem neuen Handy"],
            en: ["Set up MFA for users", "Help users set up the authenticator app", "Help with problems, e.g. a new phone"],
            pt: ["Configurar MFA para utilizadores", "Ajudar os utilizadores a configurar a app Authenticator", "Ajudar com problemas, por ex. telemóvel novo"]
        },
        lernen: {
            de: ["Firewall-Grundlagen", "Phishing erkennen und Benutzer sensibilisieren"],
            en: ["Firewall basics", "Recognising phishing and raising user awareness"],
            pt: ["Bases de firewall", "Reconhecer phishing e sensibilizar utilizadores"]
        }
    },
    {
        id: "hyperv",
        icon: "🖥️",
        art: "lab",
        aktuell: true,
        tags: ["Hyper-V", "Windows Server", "Virtualisierung"],
        titel:   { de: "Hyper-V Testlabor", en: "Hyper-V test lab", pt: "Laboratório Hyper-V" },
        kurz:    { de: "Mein aktuelles Projekt: virtuelle Maschinen, um gefahrlos zu üben.", en: "My current project: virtual machines to practise safely.", pt: "O meu projeto atual: máquinas virtuais para praticar sem riscos." },
        ziel:    { de: "Ein kleines Firmennetz auf einem PC nachbauen, um Server-Themen zu üben.", en: "Rebuild a small company network on one PC to practise server topics.", pt: "Recriar uma pequena rede de empresa num PC para praticar servidores." },
        schritte: {
            de: ["Hyper-V unter Windows aktivieren", "Virtuellen Switch erstellen", "VM mit Windows Server und VM mit Windows 11 anlegen", "Prüfpunkte vor jeder Änderung erstellen"],
            en: ["Enable Hyper-V on Windows", "Create a virtual switch", "Create a Windows Server VM and a Windows 11 VM", "Take checkpoints before every change"],
            pt: ["Ativar o Hyper-V no Windows", "Criar um switch virtual", "Criar uma VM com Windows Server e outra com Windows 11", "Criar pontos de verificação antes de cada alteração"]
        },
        lernen: {
            de: ["Active Directory, DNS und DHCP selbst auf einem Server einrichten", "Gruppenrichtlinien (GPO) testen"],
            en: ["Set up Active Directory, DNS and DHCP on a server myself", "Test group policies (GPO)"],
            pt: ["Configurar eu próprio Active Directory, DNS e DHCP num servidor", "Testar políticas de grupo (GPO)"]
        }
    },
    {
        id: "netzwerk",
        icon: "🌐",
        art: "lab",
        aktuell: true,
        tags: ["OSI-Modell", "DHCP", "DNS"],
        titel:   { de: "Netzwerktechnik", en: "Networking", pt: "Redes" },
        kurz:    { de: "Ich lerne gerade die Grundlagen der Netzwerktechnik.", en: "I am currently learning the basics of networking.", pt: "Estou a aprender as bases de redes." },
        ziel:    { de: "Verstehen, wie Geräte in einem Netzwerk miteinander kommunizieren.", en: "Understand how devices in a network talk to each other.", pt: "Perceber como os aparelhos comunicam numa rede." },
        schritte: {
            de: ["Fachliteratur lesen", "Das OSI-Modell mit Beispielen lernen", "DHCP und DNS verstehen", "Das Gelernte im Hyper-V-Labor ausprobieren"],
            en: ["Reading technical literature", "Learning the OSI model with examples", "Understanding DHCP and DNS", "Trying it out in my Hyper-V lab"],
            pt: ["Ler literatura técnica", "Aprender o modelo OSI com exemplos", "Perceber DHCP e DNS", "Experimentar no meu laboratório Hyper-V"]
        },
        lernen: {
            de: ["Subnetting", "VLANs und Routing"],
            en: ["Subnetting", "VLANs and routing"],
            pt: ["Subnetting", "VLANs e routing"]
        }
    },
    {
        id: "linux",
        icon: "🐧",
        art: "lab",
        aktuell: true,
        tags: ["Linux", "Terminal", "Grundlagen"],
        titel:   { de: "Linux-Grundlagen", en: "Linux basics", pt: "Bases de Linux" },
        kurz:    { de: "Zu Hause lerne ich die ersten Schritte mit Linux.", en: "At home I am taking my first steps with Linux.", pt: "Em casa estou a dar os primeiros passos em Linux." },
        ziel:    { de: "Mich auch ausserhalb von Windows sicher bewegen können.", en: "Be able to work confidently outside of Windows too.", pt: "Saber trabalhar com confiança também fora do Windows." },
        schritte: {
            de: ["Linux in einer virtuellen Maschine installieren", "Mit der Kommandozeile arbeiten", "Dateien, Ordner und Rechte verstehen"],
            en: ["Install Linux in a virtual machine", "Work with the command line", "Understand files, folders and permissions"],
            pt: ["Instalar Linux numa máquina virtual", "Trabalhar com a linha de comandos", "Perceber ficheiros, pastas e permissões"]
        },
        lernen: {
            de: ["Software installieren und Updates verwalten", "Einfache Bash-Skripte"],
            en: ["Install software and manage updates", "Simple Bash scripts"],
            pt: ["Instalar software e gerir atualizações", "Scripts Bash simples"]
        }
    },
    {
        id: "cyber",
        icon: "🔐",
        art: "lab",
        aktuell: true,
        tags: ["Cybersecurity", "TryHackMe", "Grundlagen"],
        titel:   { de: "Cybersecurity-Grundlagen", en: "Cybersecurity basics", pt: "Bases de cibersegurança" },
        kurz:    { de: "Ich lerne die Grundlagen der Cybersecurity mit TryHackMe.", en: "I am learning the basics of cybersecurity with TryHackMe.", pt: "Estou a aprender as bases de cibersegurança com o TryHackMe." },
        ziel:    { de: "Verstehen, wie Angriffe funktionieren und wie man sich schützt.", en: "Understand how attacks work and how to protect against them.", pt: "Perceber como funcionam os ataques e como nos protegemos." },
        schritte: {
            de: ["Lernpfade und Übungen auf TryHackMe bearbeiten", "Häufige Angriffe kennenlernen (z. B. Phishing, Malware)", "Schutzmassnahmen verstehen", "Mein Wissen aus dem Praktikum (MFA) einordnen"],
            en: ["Work through learning paths and exercises on TryHackMe", "Learn about common attacks (e.g. phishing, malware)", "Understand protective measures", "Connect it with what I do in my internship (MFA)"],
            pt: ["Fazer percursos e exercícios no TryHackMe", "Conhecer ataques comuns (por ex. phishing, malware)", "Perceber as medidas de proteção", "Ligar ao que faço no estágio (MFA)"]
        },
        lernen: {
            de: ["Netzwerksicherheit und Firewalls", "Sicherheitsvorfälle erkennen"],
            en: ["Network security and firewalls", "Recognising security incidents"],
            pt: ["Segurança de redes e firewalls", "Reconhecer incidentes de segurança"]
        }
    },
    {
        id: "website",
        icon: "🌍",
        art: "lab",
        tags: ["HTML", "CSS", "JavaScript", "DNS"],
        titel:   { de: "Diese Website", en: "This website", pt: "Este site" },
        kurz:    { de: "Online unter eigener Domain – und ich verbessere sie jeden Tag.", en: "Online under my own domain – and I improve it every day.", pt: "Online com domínio próprio – e melhoro-o todos os dias." },
        ziel:    { de: "Meine Projekte zeigen – und dabei Webtechnik lernen.", en: "Show my projects – and learn web technology along the way.", pt: "Mostrar os meus projetos – e aprender tecnologia web pelo caminho." },
        schritte: {
            de: ["Struktur mit HTML, Design mit CSS", "Terminal, Netzwerkplan und 3 Sprachen mit JavaScript", "Hell/Dunkel-Modus und Handy-Ansicht", "Domain franciscoribeiro-it.ch mit DNS verbunden"],
            en: ["Structure with HTML, design with CSS", "Terminal, network diagram and 3 languages with JavaScript", "Light/dark mode and mobile view", "Connected the domain franciscoribeiro-it.ch via DNS"],
            pt: ["Estrutura com HTML, design com CSS", "Terminal, esquema de rede e 3 línguas com JavaScript", "Modo claro/escuro e versão para telemóvel", "Domínio franciscoribeiro-it.ch ligado por DNS"]
        },
        lernen: {
            de: ["Versionen mit Git und GitHub verwalten"],
            en: ["Manage versions with Git and GitHub"],
            pt: ["Gerir versões com Git e GitHub"]
        }
    }
];


/* ---------- 4. REDE INTERATIVA ----------
   A chave (ex. "server") é igual ao data-geraet do SVG no index.html.
   konfig: linhas de exemplo (iguais em todas as línguas). */

const NETZWERK = {
    internet: {
        name: { de: "Internet", en: "Internet", pt: "Internet" },
        osi: "—",
        funktion: { de: "Das weltweite Netz. Der Provider gibt der Firma eine öffentliche IP-Adresse.", en: "The worldwide network. The provider gives the company a public IP address.", pt: "A rede mundial. O fornecedor dá à empresa um endereço IP público." },
        konfig: ["WAN-IP: 203.0.113.25 (öffentlich)", "DNS: 1.1.1.1 / 8.8.8.8"],
        gelernt: { de: "Private Adressen (192.168.x.x) werden im Internet nicht geroutet – dafür gibt es NAT.", en: "Private addresses (192.168.x.x) are not routed on the internet – that is what NAT is for.", pt: "Endereços privados (192.168.x.x) não circulam na Internet – é para isso que serve o NAT." }
    },
    firewall: {
        name: { de: "Firewall / Router", en: "Firewall / router", pt: "Firewall / router" },
        osi: "3–7",
        funktion: { de: "Trennt das interne Netz vom Internet und entscheidet, welcher Verkehr erlaubt ist.", en: "Separates the internal network from the internet and decides which traffic is allowed.", pt: "Separa a rede interna da Internet e decide que tráfego é permitido." },
        konfig: ["LAN: 192.168.10.1/24 (Gateway)", "NAT: LAN → WAN", "Regel: eingehend alles blockieren", "VPN für Fernzugriff"],
        gelernt: { de: "Standardregel: alles verbieten, nur das Nötige erlauben.", en: "Default rule: deny everything, allow only what is needed.", pt: "Regra base: bloquear tudo e permitir só o necessário." }
    },
    switch: {
        name: { de: "Switch", en: "Switch", pt: "Switch" },
        osi: "2",
        funktion: { de: "Verbindet die Geräte im LAN und leitet Daten anhand der MAC-Adresse an den richtigen Port.", en: "Connects devices in the LAN and forwards data to the right port using the MAC address.", pt: "Liga os aparelhos na rede local e envia os dados para a porta certa pelo endereço MAC." },
        konfig: ["24 Ports, 1 Gbit/s", "VLAN 10: Clients", "VLAN 20: Server"],
        gelernt: { de: "Mit VLANs kann man ein physisches Netz in mehrere logische Netze aufteilen.", en: "VLANs split one physical network into several logical networks.", pt: "Com VLANs divide-se uma rede física em várias redes lógicas." }
    },
    server: {
        name: { de: "Windows Server", en: "Windows Server", pt: "Windows Server" },
        osi: "7",
        funktion: { de: "Herz des Netzes: Active Directory (Benutzer & Computer), DNS (Namen → IP) und DHCP (IP-Adressen verteilen).", en: "Heart of the network: Active Directory (users & computers), DNS (names → IP) and DHCP (handing out IP addresses).", pt: "O coração da rede: Active Directory (utilizadores e computadores), DNS (nomes → IP) e DHCP (distribui IPs)." },
        konfig: ["Name: SRV01 · IP: 192.168.10.10 (fest)", "Domäne: lab.local", "DHCP-Bereich: .100 – .200", "Rollen: AD DS, DNS, DHCP"],
        gelernt: { de: "Server brauchen immer eine feste IP-Adresse – sonst finden die Clients sie nicht.", en: "Servers always need a static IP address – otherwise clients cannot find them.", pt: "Um servidor precisa sempre de IP fixo – senão os clientes não o encontram." }
    },
    client: {
        name: { de: "Client-PC", en: "Client PC", pt: "PC cliente" },
        osi: "1–7",
        funktion: { de: "Der Arbeitsplatz der Mitarbeitenden. Meldet sich an der Domäne an.", en: "The employees' workstation. Logs on to the domain.", pt: "O posto de trabalho dos colaboradores. Entra no domínio." },
        konfig: ["Windows 11 Pro", "IP: automatisch per DHCP", "DNS: 192.168.10.10", "Mitglied der Domäne lab.local"],
        gelernt: { de: "Damit ein PC der Domäne beitreten kann, muss er den Server als DNS benutzen.", en: "A PC can only join the domain if it uses the server as its DNS.", pt: "Um PC só entra no domínio se usar o servidor como DNS." }
    },
    nas: {
        name: { de: "NAS", en: "NAS", pt: "NAS" },
        osi: "7",
        funktion: { de: "Netzwerkspeicher für Freigaben und Backups.", en: "Network storage for shared folders and backups.", pt: "Armazenamento em rede para pastas partilhadas e backups." },
        konfig: ["IP: 192.168.10.20 (fest)", "RAID 1 (gespiegelt)", "Freigabe: \\\\NAS01\\Backup", "Tägliches Backup um 22:00"],
        gelernt: { de: "RAID ist kein Backup: Ein gelöschter Ordner ist auf beiden Disks weg.", en: "RAID is not a backup: a deleted folder is gone on both disks.", pt: "RAID não é backup: uma pasta apagada desaparece dos dois discos." }
    },
    drucker: {
        name: { de: "Drucker", en: "Printer", pt: "Impressora" },
        osi: "7",
        funktion: { de: "Netzwerkdrucker, den alle Mitarbeitenden nutzen.", en: "Network printer used by all employees.", pt: "Impressora de rede usada por todos." },
        konfig: ["IP: 192.168.10.30 (DHCP-Reservierung)", "Verteilt per Gruppenrichtlinie"],
        gelernt: { de: "Eine DHCP-Reservierung gibt einem Gerät immer dieselbe IP – zentral verwaltet.", en: "A DHCP reservation always gives a device the same IP – managed centrally.", pt: "Uma reserva DHCP dá sempre o mesmo IP a um aparelho – gerido num só sítio." }
    }
};


/* ---------- 5. PERCURSO (cronologia) ----------
   Mais recente primeiro. typ: "ziel", "beruf" ou "ausbildung" (muda a cor do ponto). */

const WERDEGANG = [
    { zeit: "08.2027", typ: "ziel",
      titel: { de: "Ziel: Lehre als ICT-Fachmann EFZ", en: "Goal: ICT specialist apprenticeship (EFZ)", pt: "Objetivo: aprendizagem ICT-Fachmann EFZ" },
      ort: "",
      text: { de: "Start der Lehre im Sommer 2027.", en: "Start of the apprenticeship in summer 2027.", pt: "Início da aprendizagem no verão de 2027." } },
    { zeit: "09.2026 – 07.2027", typ: "beruf",
      titel: { de: "IT-Praktikum", en: "IT internship", pt: "Estágio de informática" },
      ort: "Typotex AG, Oberuzwil",
      text: { de: "Computer einrichten, Hard- und Software installieren, Benutzer unterstützen. Daneben 1 Tag pro Woche Schule.", en: "Setting up computers, installing hardware and software, supporting users. Plus 1 day of school per week.", pt: "Preparar computadores, instalar hardware e software, apoiar utilizadores. Mais 1 dia de escola por semana." } },
    { zeit: "11.2023 – 08.2026", typ: "ausbildung",
      titel: { de: "Berufliche Neuorientierung", en: "Career change", pt: "Reorientação profissional" },
      ort: "",
      text: { de: "Potenzialabklärung mit klarem Ergebnis: Stärken im ICT-Bereich.", en: "Aptitude assessment with a clear result: strengths in ICT.", pt: "Avaliação de potencial com resultado claro: pontos fortes em TIC." } },
    { zeit: "02.2023 – 10.2023", typ: "beruf",
      titel: { de: "Monteur", en: "Fitter", pt: "Montador" },
      ort: "SIVAG AG, Märstetten",
      text: { de: "Montage komplexer Anlagen mit hoher Genauigkeit.", en: "Assembly of complex systems with high precision.", pt: "Montagem de instalações complexas com grande precisão." } },
    { zeit: "09.2021 – 09.2022", typ: "beruf",
      titel: { de: "Allrounder", en: "All-rounder", pt: "Polivalente" },
      ort: "Garage Germann, Frauenfeld",
      text: { de: "Werkstatt, Kundenservice und Einführung neuer Mitarbeitender.", en: "Workshop, customer service and onboarding new staff.", pt: "Oficina, apoio ao cliente e integração de novos colegas." } },
    { zeit: "07.2020 – 03.2021", typ: "beruf",
      titel: { de: "Autolackierer", en: "Car painter", pt: "Pintor automóvel" },
      ort: "AutoPache GmbH, Felben-Wellhausen",
      text: { de: "", en: "", pt: "" } },
    { zeit: "2016 – 2020", typ: "ausbildung",
      titel: { de: "Lehre Carrossier Lackiererei EFZ", en: "Apprenticeship car body painter (EFZ)", pt: "Aprendizagem Carrossier Lackiererei EFZ" },
      ort: "Manganiello AG, Hüttwilen",
      text: { de: "Abschluss mit Auszeichnung.", en: "Completed with distinction.", pt: "Concluída com distinção." } },
    { zeit: "2014 – 2016", typ: "ausbildung",
      titel: { de: "Deutschkurs & Brückenangebot", en: "German course & bridging year", pt: "Curso de alemão e ano de transição" },
      ort: "Frauenfeld / Kreuzlingen",
      text: { de: "", en: "", pt: "" } }
];


/* ---------- 6. TERMINAL ----------
   Cada comando devolve uma lista de linhas, em cada língua.
   "aliases" = outros nomes para o mesmo comando (ex. "objetivo" → "ziel").
   Linhas que começam por "[+]" ficam verdes; por "#" ficam cinzentas. */

const TERMINAL = {
    willkommen: {
        de: ["Windows PowerShell – Francisco Edition", "Tippen Sie 'help' für alle Befehle.", ""],
        en: ["Windows PowerShell – Francisco Edition", "Type 'help' to see all commands.", ""],
        pt: ["Windows PowerShell – Francisco Edition", "Escreva 'help' para ver todos os comandos.", ""]
    },
    unbekannt: {
        de: "Der Befehl \"{x}\" wurde nicht erkannt. Tippen Sie 'help'.",
        en: "The term \"{x}\" is not recognized. Type 'help'.",
        pt: "O comando \"{x}\" não foi reconhecido. Escreva 'help'."
    },
    befehle: {
        help: {
            aliases: ["get-help", "?", "hilfe", "ajuda"],
            de: ["Verfügbare Befehle:", "  whoami     Wer bin ich?", "  skills     Meine Kenntnisse", "  ziel       Mein Ziel", "  projekte   Meine Projekte", "  kontakt    So erreichen Sie mich", "  get-date   Datum und Uhrzeit", "  lang de|en|pt   Sprache wechseln", "  theme      Hell/Dunkel", "  cls        Bildschirm leeren"],
            en: ["Available commands:", "  whoami     Who am I?", "  skills     My skills", "  ziel       My goal (also: goal)", "  projekte   My projects (also: projects)", "  kontakt    How to reach me (also: contact)", "  get-date   Date and time", "  lang de|en|pt   Change language", "  theme      Light/dark", "  cls        Clear screen"],
            pt: ["Comandos disponíveis:", "  whoami     Quem sou eu?", "  skills     As minhas competências", "  ziel       O meu objetivo (ou: objetivo)", "  projekte   Os meus projetos (ou: projetos)", "  kontakt    Como me contactar (ou: contacto)", "  get-date   Data e hora", "  lang de|en|pt   Mudar de língua", "  theme      Claro/escuro", "  cls        Limpar o ecrã"]
        },
        whoami: {
            aliases: [],
            de: ["Francisco Ribeiro", "IT-Praktikant bei Typotex AG"],
            en: ["Francisco Ribeiro", "IT intern at Typotex AG"],
            pt: ["Francisco Ribeiro", "Estagiário de informática na Typotex AG"]
        },
        skills: {
            aliases: ["get-skills"],
            de: ["[+] Windows 10/11", "[+] Domäne & Software-Installation", "[+] Hardware & Support", "[+] Backup-Kontrolle", "[+] MFA / IT-Sicherheit", "# Lerne gerade: Hyper-V, Netzwerktechnik, Linux, Cybersecurity"],
            en: ["[+] Windows 10/11", "[+] Domain join & software installation", "[+] Hardware & support", "[+] Backup monitoring", "[+] MFA / IT security", "# Currently learning: Hyper-V, networking, Linux, cybersecurity"],
            pt: ["[+] Windows 10/11", "[+] Domínio e instalação de software", "[+] Hardware e suporte", "[+] Controlo de backups", "[+] MFA / segurança", "# A aprender agora: Hyper-V, redes, Linux, cibersegurança"],
        },
        ziel: {
            aliases: ["goal", "objetivo"],
            de: ["ICT-Fachmann EFZ – Sommer 2027", "Ganze Schweiz"],
            en: ["ICT specialist EFZ – summer 2027", "Anywhere in Switzerland"],
            pt: ["ICT-Fachmann EFZ – verão de 2027", "Toda a Suíça"]
        },
        projekte: {
            aliases: ["projects", "projetos", "ls", "dir"],
            de: ["{projekte}", "# Details: scrollen Sie zu 'Meine Projekte'"],
            en: ["{projekte}", "# Details: scroll to 'My projects'"],
            pt: ["{projekte}", "# Detalhes: desça até 'Os meus projetos'"]
        },
        kontakt: {
            aliases: ["contact", "contacto", "mail"],
            de: ["E-Mail: franciscojmr98@gmail.com", "Web:    franciscoribeiro-it.ch"],
            en: ["E-mail: franciscojmr98@gmail.com", "Web:    franciscoribeiro-it.ch"],
            pt: ["E-mail: franciscojmr98@gmail.com", "Web:    franciscoribeiro-it.ch"]
        }
    }
};
