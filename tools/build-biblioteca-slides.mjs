import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const { Presentation, PresentationFile } = await import(
  pathToFileURL(
    "C:/Users/Jaya/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/@oai/artifact-tool/dist/artifact_tool.mjs",
  ).href
);

const ROOT = "C:/Users/Jaya/Projetos/aula01";
const OUT_DIR = path.join(ROOT, "outputs");
const QA_DIR = "C:/tmp/codex-presentations/biblioteca-aula-slides/qa";
const FINAL_PPTX = path.join(OUT_DIR, "biblioteca-encantada-tecnologica-slides.pptx");

const W = 1280;
const H = 720;

const palette = {
  ink: "#111827",
  deep: "#15191f",
  panel: "#202833",
  panel2: "#25313d",
  parchment: "#f4ead7",
  parchment2: "#fff8ea",
  amber: "#e5b75f",
  teal: "#4fb6aa",
  violet: "#8f7ad8",
  rose: "#d7787a",
  mist: "#d7e0dc",
  muted: "#9aa7a1",
  white: "#ffffff",
};

async function writeBlob(filePath, blob) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, Buffer.from(await blob.arrayBuffer()));
}

async function imageBlob(filePath) {
  const bytes = await fs.readFile(filePath);
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}

function bg(slide, fill = palette.deep) {
  slide.background.fill = fill;
  slide.shapes.add({
    geometry: "rect",
    position: { left: 0, top: 0, width: W, height: H },
    fill,
    line: { style: "solid", fill, width: 0 },
  });
  slide.shapes.add({
    geometry: "rect",
    position: { left: 0, top: 0, width: W, height: 10 },
    fill: palette.amber,
    line: { style: "solid", fill: palette.amber, width: 0 },
  });
}

function text(slide, value, x, y, w, h, options = {}) {
  const shape = slide.shapes.add({
    geometry: "textbox",
    position: { left: x, top: y, width: w, height: h },
    fill: "none",
    line: { style: "solid", fill: "none", width: 0 },
  });
  shape.text = value;
  shape.text.style = {
    fontSize: options.size ?? 24,
    bold: options.bold ?? false,
    color: options.color ?? palette.parchment2,
    alignment: options.align ?? "left",
    typeface: options.face ?? "Aptos",
  };
  return shape;
}

function box(slide, x, y, w, h, options = {}) {
  return slide.shapes.add({
    geometry: options.geometry ?? "roundRect",
    position: { left: x, top: y, width: w, height: h },
    fill: options.fill ?? palette.panel,
    line: {
      style: "solid",
      fill: options.line ?? palette.amber,
      width: options.width ?? 1.5,
    },
    borderRadius: options.radius ?? "rounded-lg",
  });
}

function pill(slide, value, x, y, w, options = {}) {
  box(slide, x, y, w, 36, {
    fill: options.fill ?? "#00000000",
    line: options.line ?? palette.teal,
    width: 1.2,
  });
  text(slide, value, x + 16, y + 8, w - 32, 22, {
    size: options.size ?? 14,
    bold: true,
    color: options.color ?? palette.mist,
    align: "center",
  });
}

function titleSlide(slide, title, subtitle, eyebrow) {
  bg(slide);
  text(slide, eyebrow, 72, 76, 640, 32, {
    size: 16,
    bold: true,
    color: palette.teal,
  });
  text(slide, title, 72, 154, 760, 176, {
    size: 58,
    bold: true,
    color: palette.parchment2,
    face: "Aptos Display",
  });
  text(slide, subtitle, 76, 368, 690, 96, {
    size: 25,
    color: palette.mist,
  });
  box(slide, 848, 132, 306, 396, { fill: palette.panel, line: palette.amber });
  text(slide, "Obsidian", 894, 185, 220, 34, { size: 26, bold: true, color: palette.amber });
  text(slide, "NotebookLM", 894, 255, 220, 34, { size: 26, bold: true, color: palette.teal });
  text(slide, "Claude", 894, 325, 220, 34, { size: 26, bold: true, color: palette.parchment2 });
  text(slide, "Skills", 894, 395, 220, 34, { size: 26, bold: true, color: palette.violet });
  text(slide, "Uma biblioteca viva para memoria, fonte e acao.", 72, 614, 840, 34, {
    size: 22,
    color: palette.amber,
  });
}

function sectionSlide(slide, room, title, role, mission, color = palette.amber) {
  bg(slide);
  pill(slide, room, 72, 72, 180, { line: color, color });
  text(slide, title, 72, 134, 760, 92, {
    size: 43,
    bold: true,
    color: palette.parchment2,
    face: "Aptos Display",
  });
  text(slide, role, 76, 260, 700, 84, { size: 26, color: palette.mist });
  box(slide, 72, 424, 760, 150, { fill: palette.panel2, line: color });
  text(slide, "Prove que saiu da sala", 108, 462, 420, 28, {
    size: 20,
    bold: true,
    color,
  });
  text(slide, mission, 108, 504, 660, 58, { size: 23, color: palette.parchment2 });
  box(slide, 898, 126, 260, 380, { fill: "#00000000", line: color, width: 2 });
  text(slide, "Funcao mental", 938, 178, 190, 28, { size: 20, bold: true, color });
}

function agendaSlide(slide) {
  bg(slide);
  text(slide, "As seis salas viram um indice mental", 72, 68, 900, 54, {
    size: 41,
    bold: true,
    face: "Aptos Display",
  });
  text(slide, "Cada ferramenta ganha uma imagem, uma funcao e uma missao pratica.", 76, 136, 920, 34, {
    size: 23,
    color: palette.mist,
  });
  const rooms = [
    ["1", "Grimorio Vivo", "Obsidian guarda memoria"],
    ["2", "Torre Das Fontes", "NotebookLM ancora evidencia"],
    ["3", "Mesa De Estrategia", "Claude transforma contexto em decisao"],
    ["4", "Porta Secreta", "MCP abre arquivos reais"],
    ["5", "Camara Dos Feiticos", "Skills tornam o ritual repetivel"],
    ["6", "Biblioteca Viva", "LLM Wiki faz o conhecimento compor"],
  ];
  rooms.forEach((item, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 72 + col * 560;
    const y = 222 + row * 120;
    box(slide, x, y, 500, 88, { fill: palette.panel, line: i % 2 ? palette.teal : palette.amber });
    text(slide, item[0], x + 24, y + 18, 44, 44, { size: 32, bold: true, color: palette.amber, align: "center" });
    text(slide, item[1], x + 86, y + 17, 360, 28, { size: 22, bold: true, color: palette.parchment2 });
    text(slide, item[2], x + 86, y + 50, 380, 22, { size: 16, color: palette.mist });
  });
}

function quoteSlide(slide, title, quote, footer) {
  bg(slide);
  text(slide, title, 72, 72, 940, 48, { size: 38, bold: true, face: "Aptos Display" });
  box(slide, 126, 202, 1028, 260, { fill: palette.parchment, line: palette.amber, width: 2 });
  text(slide, quote, 174, 252, 930, 134, { size: 36, bold: true, color: palette.ink, face: "Aptos Display", align: "center" });
  text(slide, footer, 174, 410, 930, 34, { size: 22, color: palette.ink, align: "center" });
}

function addFooter(slide, n) {
  text(slide, String(n).padStart(2, "0"), 1164, 648, 44, 24, {
    size: 14,
    bold: true,
    color: palette.muted,
    align: "right",
  });
}

const presentation = Presentation.create({ slideSize: { width: W, height: H } });

let slide = presentation.slides.add();
titleSlide(
  slide,
  "Biblioteca Encantada Tecnologica",
  "Como fazer Obsidian, NotebookLM, Claude, MCP e Skills conversarem sem friccao.",
  "Aula lendaria sobre segundos cerebros com IA",
);
addFooter(slide, 1);

slide = presentation.slides.add();
quoteSlide(
  slide,
  "O problema nao e falta de ferramenta",
  "Seu conhecimento nao esta perdido. Ele esta trancado em salas que ainda nao conversam.",
  "Hoje a aula abre essas portas em ordem.",
);
addFooter(slide, 2);

slide = presentation.slides.add();
agendaSlide(slide);
addFooter(slide, 3);

slide = presentation.slides.add();
sectionSlide(
  slide,
  "Sala 1",
  "O Grimorio Vivo guarda memoria navegavel",
  "Obsidian transforma notas em Markdown conectavel: rastros, decisoes, links e mapas do pensamento.",
  "Pegue tres notas e encontre decisoes, perguntas abertas e uma conexao nova.",
  palette.amber,
);
text(slide, "Obsidian", 944, 236, 170, 34, { size: 30, bold: true, color: palette.amber, align: "center" });
text(slide, "Memoria que pode ser lida por humanos e por IA.", 928, 302, 210, 76, { size: 21, color: palette.mist, align: "center" });
addFooter(slide, 4);

slide = presentation.slides.add();
sectionSlide(
  slide,
  "Sala 2",
  "A Torre Das Fontes protege contra fantasia",
  "NotebookLM age como bibliotecario: responde a partir das fontes que voce entregou e ajuda a checar lastro.",
  "Faca o Bibliotecario responder uma pergunta usando so as fontes carregadas.",
  palette.teal,
);
text(slide, "NotebookLM", 920, 236, 220, 34, { size: 29, bold: true, color: palette.teal, align: "center" });
text(slide, "Ancora de evidencia antes da estrategia.", 928, 302, 210, 76, { size: 21, color: palette.mist, align: "center" });
addFooter(slide, 5);

slide = presentation.slides.add();
sectionSlide(
  slide,
  "Sala 3",
  "A Mesa De Estrategia cruza memoria e evidencia",
  "Claude recebe nota, fonte, objetivo e criterio. O trabalho dele e transformar contexto em decisao.",
  "Entregue nota + sintese e peca tese, lacunas, riscos e proxima acao.",
  palette.parchment,
);
text(slide, "Claude", 944, 236, 170, 34, { size: 31, bold: true, color: palette.parchment2, align: "center" });
text(slide, "O mago estrategista nao e a biblioteca; ele atravessa a biblioteca com voce.", 922, 294, 222, 116, { size: 20, color: palette.mist, align: "center" });
addFooter(slide, 6);

slide = presentation.slides.add();
sectionSlide(
  slide,
  "Sala 4",
  "A Porta Secreta abre arquivos reais",
  "MCP e Desktop Commander mudam o jogo: Claude deixa de depender de copia e cola e passa a acessar contexto local com permissao.",
  "Peca: liste os arquivos da minha pasta Downloads. Depois leia uma pasta do vault.",
  palette.rose,
);
text(slide, "MCP", 956, 236, 146, 34, { size: 34, bold: true, color: palette.rose, align: "center" });
text(slide, "Ponto de falha ao vivo: tenha screenshots e arquivos fallback.", 928, 300, 210, 92, { size: 20, color: palette.mist, align: "center" });
addFooter(slide, 7);

slide = presentation.slides.add();
sectionSlide(
  slide,
  "Sala 5",
  "A Camara Dos Feiticos registra o ritual",
  "Prompt e pedido. Skill e protocolo: quando usar, como agir, que saida gerar e quais criterios cumprir.",
  "Transforme um prompt que funcionou em uma skill com description, processo e criterios.",
  palette.violet,
);
text(slide, "Skills", 944, 236, 170, 34, { size: 33, bold: true, color: palette.violet, align: "center" });
text(slide, "A description e o gatilho do feitico.", 928, 302, 210, 76, { size: 21, color: palette.mist, align: "center" });
addFooter(slide, 8);

slide = presentation.slides.add();
sectionSlide(
  slide,
  "Sala 6",
  "A Biblioteca Viva faz o conhecimento compor",
  "LLM Wiki cria uma camada persistente entre fontes brutas e respostas. O conhecimento deixa de ser redescoberto a cada pergunta.",
  "Ingira uma fonte: crie pagina, atualize index.md e registre no log.md.",
  palette.teal,
);
text(slide, "LLM Wiki", 932, 236, 194, 34, { size: 31, bold: true, color: palette.teal, align: "center" });
text(slide, "A wiki e o artefato cumulativo. Obsidian e a IDE.", 928, 302, 210, 88, { size: 20, color: palette.mist, align: "center" });
addFooter(slide, 9);

slide = presentation.slides.add();
bg(slide);
text(slide, "RAG responde. Wiki Viva acumula.", 72, 70, 900, 54, { size: 42, bold: true, face: "Aptos Display" });
text(slide, "Essa e a virada conceitual que amarra a aula inteira.", 76, 132, 820, 32, { size: 23, color: palette.mist });
box(slide, 96, 222, 484, 278, { fill: palette.panel, line: palette.rose });
box(slide, 700, 222, 484, 278, { fill: palette.panel, line: palette.teal });
text(slide, "RAG comum", 132, 262, 380, 36, { size: 30, bold: true, color: palette.rose });
text(slide, "Busca trechos relevantes na hora da pergunta.\nCada consulta remonta o quebra-cabeca.\nA resposta tende a sumir no historico.", 132, 326, 388, 118, { size: 23, color: palette.mist });
text(slide, "Wiki Viva", 736, 262, 380, 36, { size: 30, bold: true, color: palette.teal });
text(slide, "Compila entendimento em Markdown.\nAtualiza conexoes, contradicoes e indice.\nBoas respostas voltam para a base.", 736, 326, 388, 118, { size: 23, color: palette.mist });
text(slide, "A biblioteca deixa de responder apenas hoje e passa a ficar mais inteligente amanha.", 166, 584, 948, 38, { size: 25, bold: true, color: palette.amber, align: "center" });
addFooter(slide, 10);

slide = presentation.slides.add();
bg(slide);
text(slide, "A demo final precisa provar o sistema inteiro", 72, 70, 980, 54, { size: 40, bold: true, face: "Aptos Display" });
text(slide, "A sequencia deve parecer inevitavel: memoria, fonte, raciocinio, porta, feitico e registro.", 76, 132, 1000, 32, { size: 22, color: palette.mist });
const steps = [
  "Abrir uma nota curta do Obsidian",
  "Mostrar uma sintese ancorada do NotebookLM",
  "Claude separa decisoes, lacunas e proxima acao",
  "Ativar second-brain-synthesizer",
  "Salvar pagina na wiki viva",
  "Atualizar index.md e log.md",
];
steps.forEach((s, i) => {
  const x = 96 + (i % 2) * 560;
  const y = 210 + Math.floor(i / 2) * 118;
  box(slide, x, y, 500, 78, { fill: palette.panel, line: i % 2 ? palette.teal : palette.amber });
  text(slide, String(i + 1), x + 24, y + 19, 36, 32, { size: 25, bold: true, color: palette.amber, align: "center" });
  text(slide, s, x + 82, y + 22, 380, 28, { size: 21, color: palette.parchment2 });
});
addFooter(slide, 11);

slide = presentation.slides.add();
bg(slide);
text(slide, "O kit transforma inspiracao em segunda-feira", 72, 70, 960, 54, { size: 40, bold: true, face: "Aptos Display" });
text(slide, "A pessoa sai com um esqueleto replicavel, nao apenas com uma memoria boa da aula.", 76, 132, 980, 32, { size: 22, color: palette.mist });
const kit = [
  "sources/",
  "wiki/",
  "wiki/index.md",
  "wiki/log.md",
  "AGENTS.md ou CLAUDE.md",
  "skill second-brain",
  "prompts/01-ingest.md",
  "prompts/02-query.md",
  "prompts/03-lint.md",
];
kit.forEach((k, i) => {
  const col = i % 3;
  const row = Math.floor(i / 3);
  const x = 100 + col * 360;
  const y = 226 + row * 96;
  box(slide, x, y, 298, 58, { fill: palette.panel2, line: col === 1 ? palette.teal : palette.amber });
  text(slide, k, x + 18, y + 18, 262, 22, { size: 20, bold: true, color: palette.parchment2, align: "center" });
});
addFooter(slide, 12);

slide = presentation.slides.add();
bg(slide);
text(slide, "Juramento do Bibliotecario", 72, 72, 820, 54, { size: 43, bold: true, face: "Aptos Display" });
box(slide, 130, 178, 1020, 370, { fill: palette.parchment, line: palette.amber, width: 2 });
text(slide, "Eu capturo no Obsidian.\nEu ancoro no NotebookLM.\nEu penso com Claude.\nEu conecto com MCP.\nEu repito com Skills.\nEu mantenho vivo com uma wiki.", 190, 226, 900, 230, {
  size: 34,
  bold: true,
  color: palette.ink,
  align: "center",
  face: "Aptos Display",
});
text(slide, "Aula inesquecivel e a que a pessoa consegue recontar e reexecutar.", 174, 592, 930, 34, { size: 24, color: palette.amber, align: "center" });
addFooter(slide, 13);

slide = presentation.slides.add();
bg(slide);
text(slide, "A primeira biblioteca viva nasce pequena", 72, 72, 900, 54, { size: 42, bold: true, face: "Aptos Display" });
text(slide, "Nao comece por migrar a vida inteira. Comece por uma nota, uma fonte, uma skill e um log.", 76, 136, 1000, 34, { size: 24, color: palette.mist });
box(slide, 108, 252, 1064, 138, { fill: palette.panel, line: palette.teal });
text(slide, "Missao final", 144, 282, 260, 28, { size: 22, bold: true, color: palette.teal });
text(slide, "Escolha um tema real e rode o ciclo: capturar, ancorar, pensar, conectar, repetir e registrar.", 144, 326, 930, 34, { size: 26, color: palette.parchment2 });
text(slide, "O futuro nao e ter uma IA que sabe tudo. E ter uma IA conectada ao jeito como voce pensa, pesquisa, decide e cria.", 124, 516, 1030, 82, {
  size: 30,
  bold: true,
  color: palette.amber,
  align: "center",
  face: "Aptos Display",
});
addFooter(slide, 14);

await fs.mkdir(OUT_DIR, { recursive: true });
await fs.mkdir(QA_DIR, { recursive: true });

for (const [index, item] of presentation.slides.items.entries()) {
  const stem = `slide-${String(index + 1).padStart(2, "0")}`;
  await writeBlob(path.join(QA_DIR, `${stem}.png`), await presentation.export({ slide: item, format: "png", scale: 1 }));
  const layout = await item.export({ format: "layout" });
  await fs.writeFile(path.join(QA_DIR, `${stem}.layout.json`), await layout.text());
}

await writeBlob(
  path.join(QA_DIR, "deck-montage.webp"),
  await presentation.export({ format: "webp", montage: true, scale: 1 }),
);

const pptx = await PresentationFile.exportPptx(presentation);
await pptx.save(FINAL_PPTX);
console.log(FINAL_PPTX);
