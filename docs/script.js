

const { useState } = React;
const h = React.createElement;

const CURRICULO_URL = "assets/curriculo.pdf";

const CONTATOS = {
  email: "laviniappiratello@gmail.com",
  linkedin: "https://www.linkedin.com/in/lavinia-piratello-6a82101b1/",
  github: "https://github.com/laviniappiratello",
};

const MENU = [
  { label: "Projeto atual", href: "#destaque" },
  { label: "Experiência", href: "#experiencia" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
];

const SOBRE = [
  "Estudo Desenvolvimento de Software Multiplataforma na Fatec São José dos Campos e sou estagiária de desenvolvimento na Liax Tech, onde trabalho todo dia com banco de dados Oracle: escrevo, valido e aplico scripts SQL em chamados e incidentes de cliente.",
  "Meu interesse principal é back-end com Java e Spring Boot, dados e infraestrutura/monitoramento (Prometheus, Grafana, Zabbix). Nos projetos integrados da Fatec (as APIs) já fui Scrum Master duas vezes e trabalhei com front, back e banco, a maioria das vezes com clientes e parceiros reais.",
  "Falo inglês fluente e levo para o time comunicação clara, responsabilidade e calma para resolver problemas sob pressão.",
];

const DESTAQUE = {
  etiqueta: "API 5º semestre · 2026/2",
  status: "Em desenvolvimento",
  titulo: "Planejamento de Cobertura de RF para Redes de Sensores",
  parceiro: "Parceiro: Tecsys · Grupo Inception (Fatec SJC)",
  resumo:
    "Distribuidoras de energia precisam instalar gateways de rádio para receber os dados dos sensores espalhados pela rede elétrica. O sistema cruza os ativos da BDGD/ANEEL com o relevo do terreno e propõe onde colocar os gateways para cobrir o máximo de pontos com o mínimo de equipamentos, com parâmetros de RF configuráveis (frequência, potência, sensibilidade e altura das antenas).",
  fluxo: [
    "Dados da BDGD/ANEEL",
    "Área e filtros no mapa",
    "Candidatos a gateway",
    "Perfil de RF",
    "Cobertura com relevo",
    "Otimização",
    "Relatório e mapa",
  ],
  funcionalidades: [
    "Importação dos ativos da rede elétrica a partir da BDGD/ANEEL (geodatabase e CSV), carregados num banco PostgreSQL + PostGIS.",
    "Mapa interativo para escolher distribuidora, cidades e área de análise (polígono), com filtros por camada, nível de tensão e bairro e pontos agrupados conforme o zoom.",
    "Cálculo de cobertura considerando o relevo do terreno: a visada de cada candidato a gateway é calculada com dados de elevação (Copernicus DEM) e a curvatura da Terra.",
    "Motor de otimização que busca a menor combinação de gateways para cobrir os pontos, ou a melhor cobertura possível dentro de um número máximo de gateways.",
    "Parâmetros de RF configuráveis (frequência, potência, sensibilidade e altura), sem valores fixos no código.",
    "Relatório com indicadores (percentual de cobertura, gateways e pontos atendidos), mapa do resultado, exportação em PDF e projetos que podem ser retomados e recalculados.",
  ],
  stack: [
    "Flutter Web",
    "flutter_map",
    "Java 17",
    "Spring Boot 3",
    "PostgreSQL + PostGIS",
    "Python (ETL)",
    "OR-Tools",
    "Copernicus DEM",
    "Docker",
    "JWT",
  ],
  repo: "https://github.com/Inception-Fatec/api-5",
};

const EXPERIENCIAS = [
  {
    cargo: "Estagiária em Desenvolvimento",
    empresa: "Liax Tech",
    periodo: "mai/2026 – atual",
    local: "Home office",
    itens: [
      "Atendimento de chamados de cliente com alterações em banco de dados Oracle: análise, script SQL, validação e aplicação de patch.",
      "Análise de incidentes de produção, como falhas na integração de dados enviados para a nuvem.",
      "Scripts SQL de gestão de acessos e ajustes de cadastro, versionados com Git.",
    ],
    tags: ["Oracle SQL", "Patches", "Incidentes", "Git"],
  },
  {
    cargo: "Atendimento · Cobrança",
    empresa: "Atento",
    periodo: "nov/2025 – mai/2026",
    local: "São José dos Campos (presencial)",
    itens: ["Atendimento a clientes no setor de cobrança."],
    tags: ["Atendimento", "Comunicação"],
  },
];

const PROJETOS = [
  {
    nome: "Estação Meteorológica IoT",
    etiqueta: "API 4º semestre · 2026/1",
    parceiro: "Tecsus · Grupo Inception",
    papel: "Dev · Monitoramento",
    resumo:
      "Estações meteorológicas de baixo custo que enviam dados climáticos por MQTT para um servidor central, com portal web de dashboards e alertas.",
    detalhes: [
      "As estações medem vento, chuva, umidade, temperatura e pressão e enviam as leituras por MQTT.",
      "Um servidor central recebe, armazena (PostgreSQL e MongoDB) e processa os dados.",
      "Portal web em Next.js com dashboards, filtros por estação e período e alertas configuráveis.",
      "Infraestrutura monitorada com Prometheus e Grafana na AWS, testes com Jest e testes de carga com K6.",
    ],
    tech: ["Next.js", "PostgreSQL", "MongoDB", "MQTT", "AWS EC2", "Prometheus", "Grafana", "Jest", "K6"],
    repo: "https://github.com/Inception-Fatec/api-4",
  },
  {
    nome: "GeneSys · Gerenciador de Tarefas",
    etiqueta: "API 3º semestre · 2025/2",
    parceiro: "GSW",
    papel: "Scrum Master + Dev",
    resumo:
      "Gerenciador de tarefas para melhorar a comunicação e as entregas internas da GSW: Kanban, calendário, anexos e colaboração em tempo real, seguindo SCRUM e CDIO.",
    detalhes: [
      "Kanban com arraste de colunas (inclusive no mobile) e calendário interativo de tarefas.",
      "Criação, edição e exclusão de tarefas, atribuição a usuários, busca e upload de anexos.",
      "Colaboração em equipe com atualizações em tempo real.",
    ],
    tech: ["Java", "Spring Boot", "Scrum"],
    repo: "https://github.com/GeneSys-fatec/API-3DSM",
  },
  {
    nome: "Helpnei · Dashboard & Plataforma",
    etiqueta: "API 2º semestre · 2025/1",
    parceiro: "Helpnei",
    papel: "Dev Team",
    resumo:
      "Plataforma para profissionais de venda direta, com dashboard estratégico para empresas parceiras e cadastro de interessados em patrocínio.",
    detalhes: [
      "Dashboard com indicadores como lojas criadas, usuários impactados, comunidades atendidas e cidades alcançadas.",
      "Cadastro de interessados em patrocínio, conectando perfis compatíveis com empresas parceiras.",
    ],
    tech: ["TypeScript", "React", "Node.js"],
    repo: "https://github.com/laviniappiratello/API-2DSM",
  },
  {
    nome: "Byte Team · Vereadores",
    etiqueta: "API 1º semestre · 2024/2",
    parceiro: "Dados da Câmara de São José dos Campos",
    papel: "Scrum Master",
    resumo:
      "Site para ler e visualizar os dados legislativos da Câmara Sem Papel de São José dos Campos: busca de vereadores, perfis, proposições e estatísticas de atuação.",
    detalhes: [
      "Busca de vereadores e perfil individual de cada um.",
      "Análise das proposições e estatísticas de atuação.",
      "Dados públicos da Câmara Sem Papel de São José dos Campos.",
    ],
    tech: ["Python", "Flask", "MySQL"],
    repo: "https://github.com/laviniappiratello/Byte_Team-API-1-",
  },
];

const STACK = [
  { grupo: "Back-end", itens: ["Java", "Spring Boot", "Node.js", "Python", "Flask", "REST APIs", "JWT"] },
  {
    grupo: "Banco de dados",
    itens: ["Oracle SQL", "PostgreSQL", "PostGIS", "MySQL", "MongoDB", "Redis", "Cassandra", "Neo4j"],
  },
  {
    grupo: "Front-end & Mobile",
    itens: ["React", "Next.js", "TypeScript", "JavaScript", "Flutter", "Dart", "Tailwind CSS", "Bootstrap", "Sass"],
  },
  {
    grupo: "Cloud, Infra & Monitoramento",
    itens: ["AWS (EC2)", "Docker", "Linux", "Prometheus", "Grafana", "Zabbix", "MQTT"],
  },
  { grupo: "Testes & Dados", itens: ["Jest", "K6", "Pandas", "NumPy", "scikit-learn"] },
  { grupo: "Ferramentas", itens: ["Git", "GitHub", "VS Code", "Postman", "Figma", "CI/CD"] },
];

const CERTIFICADOS = [
  { titulo: "Artificial Intelligence Fundamentals", instituicao: "IBM", data: "jun/2024", imagem: "assets/ibm.jfif" },
  { titulo: "Backend Jr.", instituicao: "Rocketseat", data: "ago/2024", imagem: "assets/backendjr.jfif" },
  {
    titulo: "Introduction to Programming Using JavaScript",
    instituicao: "Rocketseat",
    data: "jul/2024",
    imagem: "assets/js.jfif",
  },
  { titulo: "Projeto de Sistemas Web", instituicao: "Governo Federal", data: "jun/2024", imagem: "assets/web.jfif" },
  {
    titulo: "Direito Autoral, Crimes Cibernéticos e Tributos Aplicados a Eventos",
    instituicao: "Governo Federal",
    data: "2023",
    imagem: "assets/crimescyber.jfif",
  },
];

const FORMACAO = [
  {
    curso: "Tecnologia em Desenvolvimento de Software Multiplataforma",
    instituicao: "Fatec São José dos Campos · Prof. Jessen Vidal",
    periodo: "2024 – atual · 5º semestre",
  },
  {
    curso: "Redes de Computadores",
    instituicao: "CIEB",
    periodo: "2026 – em andamento",
  },
  {
    curso: "Formação Java Spring Professional",
    instituicao: "DevSuperior",
    periodo: "2026 – em andamento",
  },
];


const svgBase = { viewBox: "0 0 24 24", "aria-hidden": "true" };
const strokeBase = {
  ...svgBase,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const IconGitHub = () =>
  h(
    "svg",
    { ...svgBase, fill: "currentColor" },
    h("path", {
      d: "M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57L9 21.07c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.34-1.76-1.34-1.76-1.08-.74.09-.73.09-.73 1.2.09 1.83 1.24 1.83 1.24 1.07 1.83 2.81 1.3 3.5 1 .1-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.62-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3",
    })
  );

const IconLinkedIn = () =>
  h(
    "svg",
    { ...svgBase, fill: "currentColor" },
    h("path", {
      d: "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05a3.74 3.74 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z",
    })
  );

const IconMail = () =>
  h(
    "svg",
    strokeBase,
    h("rect", { x: 3, y: 5, width: 18, height: 14, rx: 2 }),
    h("path", { d: "m3 7 9 6 9-6" })
  );

const IconDownload = () =>
  h(
    "svg",
    strokeBase,
    h("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
    h("path", { d: "m7 10 5 5 5-5" }),
    h("path", { d: "M12 15V3" })
  );

const linkExterno = { target: "_blank", rel: "noopener noreferrer" };

function Titulo({ children }) {
  return h("h2", { className: "section-title" }, children);
}

function Nav() {
  return h(
    "nav",
    { className: "nav" },
    h(
      "div",
      { className: "max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4" },
      h("a", { href: "#topo", className: "font-bold text-lg grad-text" }, "Lavínia"),
      h(
        "div",
        { className: "hidden md:flex items-center gap-7 text-sm" },
        MENU.map((m) => h("a", { key: m.href, href: m.href, className: "nav-link" }, m.label))
      ),
      h(
        "a",
        { href: CURRICULO_URL, ...linkExterno, className: "btn btn-primary btn-sm" },
        h(IconDownload),
        "Currículo"
      )
    )
  );
}

function Hero() {
  return h(
    "header",
    { id: "topo", className: "text-center space-y-6 pt-4" },
    h(
      "div",
      { className: "flex justify-center mb-6" },
      h("img", { src: "assets/lavinia.jpg", alt: "Foto da Lavínia", className: "profile-img float-animation" })
    ),
    h(
      "h1",
      { className: "text-4xl sm:text-5xl md:text-6xl font-bold" },
      "Olá, sou a ",
      h("span", { className: "grad-text" }, "Lavínia")
    ),
    h(
      "p",
      { className: "text-lg sm:text-xl text-gray-200 max-w-2xl mx-auto" },
      "Desenvolvedora com foco em back-end, banco de dados e infraestrutura."
    ),
    h(
      "p",
      { className: "text-gray-400 max-w-2xl mx-auto" },
      "Estagiária de desenvolvimento na Liax Tech · Estudante de DSM na Fatec São José dos Campos"
    ),
    h(
      "div",
      { className: "flex justify-center gap-3 flex-wrap" },
      ["Back-end · Dados · Infra", "Open to Work", "São José dos Campos – SP", "Inglês fluente"].map((b) =>
        h("span", { key: b, className: "badge" }, b)
      )
    ),
    h(
      "div",
      { className: "flex justify-center gap-3 flex-wrap pt-2" },
      h("a", { href: CURRICULO_URL, ...linkExterno, className: "btn btn-primary" }, h(IconDownload), "Baixar currículo"),
      h("a", { href: CONTATOS.github, ...linkExterno, className: "btn btn-ghost" }, h(IconGitHub), "GitHub"),
      h("a", { href: CONTATOS.linkedin, ...linkExterno, className: "btn btn-ghost" }, h(IconLinkedIn), "LinkedIn")
    )
  );
}

function Numeros() {
  const totalTecnologias = STACK.reduce((soma, g) => soma + g.itens.length, 0);
  const numeros = [
    { valor: String(PROJETOS.length + 1), rotulo: "Projetos integrados (APIs)" },
    { valor: Math.floor(totalTecnologias / 5) * 5 + "+", rotulo: "Tecnologias" },
    { valor: "2×", rotulo: "Scrum Master de time" },
  ];
  return h(
    "section",
    { className: "grid grid-cols-3 gap-3 sm:gap-6" },
    numeros.map((n) =>
      h(
        "div",
        { key: n.rotulo, className: "glass rounded-2xl stats-card" },
        h("div", { className: "stats-number" }, n.valor),
        h("div", { className: "stats-label" }, n.rotulo)
      )
    )
  );
}

function Sobre() {
  return h(
    "section",
    { id: "sobre", className: "panel p-6 sm:p-8 rounded-2xl" },
    h(Titulo, null, "Sobre mim"),
    h(
      "div",
      { className: "space-y-4 text-gray-300 leading-relaxed sm:text-lg" },
      SOBRE.map((p, i) => h("p", { key: i }, p))
    )
  );
}

const GATEWAYS = [
  { x: 92, y: 88, r: 64 },
  { x: 214, y: 150, r: 58 },
  { x: 252, y: 58, r: 46 },
];
const PONTOS = (() => {
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: 52 }, () => {
    const p = { x: 14 + rnd() * 292, y: 14 + rnd() * 192 };
    p.coberto = GATEWAYS.some((g) => Math.hypot(p.x - g.x, p.y - g.y) <= g.r);
    return p;
  });
})();

function CoberturaArte() {
  const linhasGrade = [];
  for (let i = 1; i < 8; i++) {
    linhasGrade.push(h("line", { key: "v" + i, x1: i * 40, y1: 0, x2: i * 40, y2: 220 }));
    if (i < 6) linhasGrade.push(h("line", { key: "h" + i, x1: 0, y1: i * 40, x2: 320, y2: i * 40 }));
  }
  return h(
    "div",
    null,
    h(
      "svg",
      {
        viewBox: "0 0 320 220",
        className: "coverage-art",
        role: "img",
        "aria-label": "Ilustração de gateways cobrindo pontos de uma rede elétrica",
      },
      h(
        "defs",
        null,
        h(
          "radialGradient",
          { id: "cobertura" },
          h("stop", { offset: "0%", stopColor: "#a5b4fc", stopOpacity: 0.32 }),
          h("stop", { offset: "100%", stopColor: "#764ba2", stopOpacity: 0.06 })
        )
      ),
      h("g", { stroke: "rgba(255,255,255,0.045)", strokeWidth: 1 }, linhasGrade),
      h(
        "g",
        { stroke: "rgba(165,180,252,0.18)", strokeWidth: 2, fill: "none" },
        h("path", { d: "M0 122 C 80 100, 140 165, 320 128" }),
        h("path", { d: "M58 0 C 92 82, 70 150, 122 220" }),
        h("path", { d: "M182 0 L 236 220" })
      ),
      GATEWAYS.map((g, i) =>
        h("circle", {
          key: "c" + i,
          cx: g.x,
          cy: g.y,
          r: g.r,
          fill: "url(#cobertura)",
          stroke: "rgba(165,180,252,0.35)",
          strokeDasharray: "4 4",
        })
      ),
      GATEWAYS.map((g, i) =>
        h("circle", {
          key: "a" + i,
          className: "coverage-ring",
          style: { animationDelay: i * 0.9 + "s" },
          cx: g.x,
          cy: g.y,
          r: g.r,
          fill: "none",
          stroke: "rgba(165,180,252,0.55)",
          strokeWidth: 1.5,
        })
      ),
      PONTOS.map((p, i) =>
        h("circle", {
          key: "p" + i,
          cx: p.x.toFixed(1),
          cy: p.y.toFixed(1),
          r: 2.6,
          fill: p.coberto ? "#c7d2fe" : "rgba(148,163,184,0.4)",
        })
      ),
      GATEWAYS.map((g, i) =>
        h(
          "g",
          { key: "g" + i },
          h("circle", { cx: g.x, cy: g.y, r: 7, fill: "#764ba2", stroke: "#fff", strokeWidth: 2 }),
          h("circle", { cx: g.x, cy: g.y, r: 2, fill: "#fff" })
        )
      )
    )
  );
}

function Destaque() {
  const d = DESTAQUE;
  return h(
    "section",
    { id: "destaque" },
    h(Titulo, null, "Projeto atual"),
    h(
      "div",
      { className: "highlight" },
      h(
        "div",
        { className: "highlight-inner p-6 sm:p-10 space-y-10" },
        h(
          "div",
          { className: "grid lg:grid-cols-5 gap-8 items-center" },
          h(
            "div",
            { className: "lg:col-span-3 space-y-4" },
            h(
              "div",
              { className: "flex flex-wrap items-center gap-3" },
              h("span", { className: "eyebrow" }, d.etiqueta),
              h("span", { className: "status" }, h("span", { className: "status-dot" }), d.status)
            ),
            h("h3", { className: "text-2xl sm:text-3xl font-bold leading-tight" }, d.titulo),
            h("p", { className: "text-purple-300 text-sm" }, d.parceiro),
            h("p", { className: "text-gray-300 leading-relaxed" }, d.resumo),
            h(
              "div",
              { className: "pt-2" },
              h("a", { href: d.repo, ...linkExterno, className: "btn btn-ghost btn-sm" }, h(IconGitHub), "Ver repositório")
            )
          ),
          h("div", { className: "lg:col-span-2" }, h(CoberturaArte))
        ),
        h(
          "div",
          null,
          h("h4", { className: "eyebrow mb-4" }, "Como funciona"),
          h(
            "ol",
            { className: "flow" },
            d.fluxo.map((passo, i) =>
              h("li", { key: passo, className: "flow-step" }, h("span", { className: "flow-num" }, i + 1), passo)
            )
          )
        ),
        h(
          "div",
          { className: "grid lg:grid-cols-3 gap-8" },
          h(
            "div",
            { className: "lg:col-span-2" },
            h("h4", { className: "eyebrow mb-4" }, "Principais funcionalidades"),
            h(
              "ul",
              { className: "list" },
              d.funcionalidades.map((c, i) => h("li", { key: i }, c))
            )
          ),
          h(
            "div",
            null,
            h("h4", { className: "eyebrow mb-4" }, "Stack do projeto"),
            h(
              "div",
              { className: "flex flex-wrap gap-2" },
              d.stack.map((t) => h("span", { key: t, className: "chip" }, t))
            )
          )
        )
      )
    )
  );
}

function Experiencia() {
  return h(
    "section",
    { id: "experiencia", className: "panel p-6 sm:p-8 rounded-2xl" },
    h(Titulo, null, "Experiência"),
    EXPERIENCIAS.map((e) =>
      h(
        "div",
        { key: e.empresa, className: "timeline-item" },
        h(
          "div",
          { className: "flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1" },
          h("h3", { className: "text-xl font-semibold" }, e.cargo),
          h("span", { className: "text-gray-400 text-sm" }, e.periodo)
        ),
        h("p", { className: "text-purple-300 mb-3" }, e.empresa, h("span", { className: "text-gray-500" }, " · " + e.local)),
        h(
          "ul",
          { className: "list mb-4" },
          e.itens.map((it, i) => h("li", { key: i }, it))
        ),
        h(
          "div",
          { className: "flex flex-wrap gap-2" },
          e.tags.map((t) => h("span", { key: t, className: "chip" }, t))
        )
      )
    )
  );
}

function CardProjeto({ p }) {
  const [aberto, setAberto] = useState(false);
  return h(
    "article",
    { className: "glass rounded-2xl p-6 flex flex-col" },
    h(
      "div",
      { className: "flex items-start justify-between gap-3" },
      h("span", { className: "eyebrow" }, p.etiqueta),
      h("span", { className: "badge badge-sm" }, p.papel)
    ),
    h("h3", { className: "text-xl font-semibold mt-3" }, p.nome),
    h("p", { className: "text-purple-300 text-sm mb-3" }, p.parceiro),
    h("p", { className: "text-gray-300 text-sm leading-relaxed" }, p.resumo),
    aberto &&
      h(
        "ul",
        { className: "list mt-4" },
        p.detalhes.map((d, i) => h("li", { key: i }, d))
      ),
    h(
      "button",
      { type: "button", className: "link-btn mt-3", onClick: () => setAberto(!aberto), "aria-expanded": aberto },
      aberto ? "Ver menos ↑" : "Ver detalhes ↓"
    ),
    h(
      "div",
      { className: "flex flex-wrap gap-2 mt-4 mb-5" },
      p.tech.map((t) => h("span", { key: t, className: "chip" }, t))
    ),
    h(
      "a",
      { href: p.repo, ...linkExterno, className: "btn btn-ghost btn-sm mt-auto self-start" },
      h(IconGitHub),
      "Repositório"
    )
  );
}

function Projetos() {
  return h(
    "section",
    { id: "projetos" },
    h(Titulo, null, "Outros projetos"),
    h(
      "div",
      { className: "grid md:grid-cols-2 gap-6 items-start" },
      PROJETOS.map((p) => h(CardProjeto, { key: p.nome, p }))
    )
  );
}

function Stack() {
  return h(
    "section",
    { id: "stack", className: "panel p-6 sm:p-8 rounded-2xl" },
    h(Titulo, null, "Stack"),
    h(
      "div",
      { className: "grid md:grid-cols-2 gap-x-10 gap-y-6" },
      STACK.map((g) =>
        h(
          "div",
          { key: g.grupo },
          h("h3", { className: "text-lg font-semibold mb-3 text-gray-300" }, g.grupo),
          h(
            "div",
            { className: "flex flex-wrap gap-2" },
            g.itens.map((t) => h("span", { key: t, className: "badge" }, t))
          )
        )
      )
    )
  );
}

function Certificados() {
  return h(
    "section",
    { id: "certificados" },
    h(Titulo, null, "Certificações"),
    h(
      "div",
      { className: "carousel" },
      CERTIFICADOS.map((c) =>
        h(
          "div",
          { key: c.titulo, className: "carousel-item" },
          h("img", { src: c.imagem, alt: "Certificado: " + c.titulo, className: "cert-img", loading: "lazy" }),
          h("h3", { className: "font-semibold leading-snug" }, c.titulo),
          h("p", { className: "text-purple-300 text-sm" }, c.instituicao),
          h("p", { className: "text-gray-400 text-sm" }, c.data)
        )
      )
    ),
    h("p", { className: "text-center text-gray-500 text-sm mt-1" }, "← arraste para ver mais →")
  );
}

function Formacao() {
  return h(
    "section",
    { id: "formacao", className: "panel p-6 sm:p-8 rounded-2xl" },
    h(Titulo, null, "Formação"),
    FORMACAO.map((f) =>
      h(
        "div",
        { key: f.curso, className: "timeline-item" },
        h("h3", { className: "text-xl font-semibold mb-1" }, f.curso),
        h("p", { className: "text-purple-300 mb-1" }, f.instituicao),
        h("p", { className: "text-gray-400 text-sm" }, f.periodo)
      )
    )
  );
}

function Contato() {
  const links = [
    { icone: IconMail, titulo: "Email", texto: CONTATOS.email, href: "mailto:" + CONTATOS.email },
    { icone: IconLinkedIn, titulo: "LinkedIn", texto: "/in/lavinia-piratello", href: CONTATOS.linkedin, externo: true },
    { icone: IconGitHub, titulo: "GitHub", texto: "@laviniappiratello", href: CONTATOS.github, externo: true },
  ];
  return h(
    "section",
    { id: "contato", className: "panel p-6 sm:p-8 rounded-2xl" },
    h(Titulo, null, "Vamos conversar?"),
    h(
      "p",
      { className: "text-gray-300 mb-6" },
      "Estou aberta a vagas júnior e de estágio em back-end, dados e infraestrutura. Me chama!"
    ),
    h(
      "div",
      { className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4" },
      links.map((l) =>
        h(
          "a",
          { key: l.titulo, href: l.href, className: "contact-link", ...(l.externo ? linkExterno : {}) },
          h(l.icone),
          h(
            "div",
            { className: "min-w-0" },
            h("div", { className: "font-semibold" }, l.titulo),
            h("div", { className: "text-sm text-gray-400 truncate" }, l.texto)
          )
        )
      )
    ),
    h(
      "div",
      { className: "mt-6" },
      h("a", { href: CURRICULO_URL, ...linkExterno, className: "btn btn-primary" }, h(IconDownload), "Baixar currículo (PDF)")
    )
  );
}

function Rodape() {
  return h(
    "footer",
    { className: "text-center text-gray-500 text-sm py-10" },
    h("p", null, "© " + new Date().getFullYear() + " Lavínia · Feito com React e Tailwind CSS"),
    h("p", { className: "mt-1" }, "São José dos Campos – SP")
  );
}

function App() {
  return h(
    "div",
    { className: "min-h-screen" },
    h(Nav),
    h(
      "main",
      { className: "max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-16 sm:space-y-20" },
      h(Hero),
      h(Numeros),
      h(Destaque),
      h(Sobre),
      h(Experiencia),
      h(Projetos),
      h(Stack),
      h(Certificados),
      h(Formacao),
      h(Contato)
    ),
    h(Rodape)
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));