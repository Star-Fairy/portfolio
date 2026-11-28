/*
  PORTFÓLIO: edite este arquivo para incluir ou atualizar projetos.
  Troque textos marcados como exemplo quando tiver detalhes confirmados.
  Não inclua tecnologias, resultados ou créditos que não queira afirmar publicamente.
*/
window.PORTFOLIO = {
  groups: [
    {
      id: "software",
      number: "01",
      title: "Software & Automation",
      description: "Ferramentas e fluxos para tornar tarefas mais simples.",
      projects: [
        { title: "Rastreador NFC-e", status: "Projeto em desenvolvimento", description: "Projeto relacionado à captura e organização de informações de documentos fiscais. Mais detalhes em breve.", kind: "software", href: "#contato", linkLabel: "Em breve" },
        { title: "Python Project Builder", status: "Projeto em desenvolvimento", description: "Uma iniciativa para automatizar a criação de estruturas de projetos Python. Detalhes serão adicionados quando confirmados.", kind: "software", href: "#contato", linkLabel: "Em breve" }
      ]
    },
    {
      id: "ai",
      number: "02",
      title: "AI & Experiments",
      description: "Investigações práticas em inteligência artificial.",
      projects: [
        { title: "Amaris", status: "Experimento", description: "Projeto experimental com IA. Escopo e funcionamento serão descritos conforme forem definidos.", kind: "ai", href: "#contato", linkLabel: "Em breve" },
        { title: "MicroFlySLM", status: "Experimento", description: "Uma exploração com modelos de linguagem pequenos. Mais informações em breve.", kind: "ai", href: "#contato", linkLabel: "Em breve" }
      ]
    },
    {
      id: "interactive",
      number: "03",
      title: "Interactive Experiences",
      description: "Histórias e ideias que convidam à participação.",
      projects: [
        { title: "Loira do Banheiro", status: "Jogo para navegador · PT-BR / EN", description: "Uma conversa aparentemente inocente vira uma fuga pela escola. Entre, explore e tente chegar ao amanhecer.", kind: "game", href: "loira-do-banheiro.html", linkLabel: "Jogar agora", featured: true, cover: "game-build/screenshots/01-inicio.jpg" }
      ]
    },
    {
      id: "creative",
      number: "04",
      title: "Creative Experiments",
      description: "Estudos visuais, ideias autorais e formas em descoberta.",
      projects: [
        { title: "Caderno de experimentos", status: "Espaço aberto", description: "Uma seção reservada a explorações criativas futuras.", kind: "creative", href: "#contato", linkLabel: "Em breve" }
      ]
    }
  ]
};
