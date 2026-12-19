import { SITE_NAME } from "./siteConfig";

export type Locale = "en" | "es" | "pt";

export type GlazeId =
  | "pine"
  | "sage"
  | "ink-blue"
  | "sealing-red"
  | "ivory"
  | "plum"
  | "pink"
  | "teal"
  | "lavender"
  | "emerald"
  | "snow"
  | "champagne"
  | "ice"
  | "charcoal"
  | "silver";

export type TopperId = "star" | "diamond" | "heart" | "moon" | "flower";
export type LightsId = "warm" | "colorful" | "none";
export type BaublesId = "glass" | "vintage" | "ceramic" | "none";

export interface TreeConfig {
  name: string;
  glaze: GlazeId;
  topper: TopperId;
  lights: LightsId;
  baubles: BaublesId;
}

export interface GiftItem {
  id: string;
  from: string;
  message: string;
  color: string;
  ribbonColor: string;
  createdAt: string;
}

export interface SavedTree extends TreeConfig {
  code: string;
  accessCode: string;
  gifts: GiftItem[];
  createdAt: string;
}

export interface GlazeOption {
  id: GlazeId;
  hex: string;
  label: Record<Locale, string>;
}

export const GLAZES: GlazeOption[] = [
  { id: "pine", hex: "#1f3a2e", label: { en: "Pine", es: "Pino", pt: "Pinheiro" } },
  { id: "sage", hex: "#5a7262", label: { en: "Sage", es: "Salvia", pt: "Sálvia" } },
  { id: "ink-blue", hex: "#21324b", label: { en: "Ink blue", es: "Azul tinta", pt: "Azul tinta" } },
  { id: "sealing-red", hex: "#6b231e", label: { en: "Sealing red", es: "Rojo lacre", pt: "Vermelho lacre" } },
  { id: "ivory", hex: "#dcd7c9", label: { en: "Ivory", es: "Marfil", pt: "Marfim" } },
  { id: "plum", hex: "#4a2c48", label: { en: "Plum", es: "Ciruela", pt: "Ameixa" } },
  { id: "pink", hex: "#c78e94", label: { en: "Pink", es: "Rosa", pt: "Rosa" } },
  { id: "teal", hex: "#38757a", label: { en: "Teal", es: "Verde azulado", pt: "Verde-azulado" } },
  { id: "lavender", hex: "#9c93c6", label: { en: "Lavender", es: "Lavanda", pt: "Lavanda" } },
  { id: "emerald", hex: "#1d5d42", label: { en: "Emerald", es: "Esmeralda", pt: "Esmeralda" } },
  { id: "snow", hex: "#eceee9", label: { en: "Snow", es: "Nieve", pt: "Neve" } },
  { id: "champagne", hex: "#b49c6e", label: { en: "Champagne", es: "Champán", pt: "Champanhe" } },
  { id: "ice", hex: "#9abbd1", label: { en: "Ice", es: "Hielo", pt: "Gelo" } },
  { id: "charcoal", hex: "#222423", label: { en: "Charcoal", es: "Carbón", pt: "Carvão" } },
  { id: "silver", hex: "#a9aeb2", label: { en: "Silver", es: "Plata", pt: "Prata" } },
];

export const TOPPERS: { id: TopperId; label: Record<Locale, string> }[] = [
  { id: "star", label: { en: "Star", es: "Estrella", pt: "Estrela" } },
  { id: "diamond", label: { en: "Diamond", es: "Diamante", pt: "Diamante" } },
  { id: "heart", label: { en: "Heart", es: "Corazón", pt: "Coração" } },
  { id: "moon", label: { en: "Moon", es: "Luna", pt: "Lua" } },
  { id: "flower", label: { en: "Flower", es: "Flor", pt: "Flor" } },
];

export const LIGHTS: { id: LightsId; label: Record<Locale, string> }[] = [
  { id: "warm", label: { en: "Warm", es: "Cálidas", pt: "Quentes" } },
  { id: "colorful", label: { en: "Colorful", es: "De colores", pt: "Coloridas" } },
  { id: "none", label: { en: "No lights", es: "Sin luces", pt: "Sem luzes" } },
];

export const BAUBLES: { id: BaublesId; label: Record<Locale, string> }[] = [
  { id: "glass", label: { en: "Glass", es: "Cristal", pt: "Cristal" } },
  { id: "vintage", label: { en: "Vintage", es: "Vintage", pt: "Vintage" } },
  { id: "ceramic", label: { en: "Ceramic", es: "Cerámica", pt: "Cerâmica" } },
  { id: "none", label: { en: "No baubles", es: "Sin esferas", pt: "Sem bolas" } },
];

export type FaqCategory = "all" | "gifts" | "tree" | "code";

export interface FaqItem {
  category: Exclude<FaqCategory, "all">;
  q: Record<Locale, string>;
  a: Record<Locale, string>;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    category: "tree",
    q: {
      en: `What is ${SITE_NAME}?`,
      es: `¿Qué es ${SITE_NAME}?`,
      pt: `O que é ${SITE_NAME}?`,
    },
    a: {
      en: "A Christmas tree where your friends and family leave you gifts with a message inside. You open them on December 25.",
      es: "Un árbol de Navidad donde tus amigos y familia te dejan regalos con un mensaje dentro. Los abres el 25 de diciembre.",
      pt: "Uma árvore de Natal onde seus amigos e família deixam presentes com uma mensagem dentro. Você abre no dia 25 de dezembro.",
    },
  },
  {
    category: "gifts",
    q: {
      en: "How do people leave me gifts?",
      es: "¿Cómo me dejan regalos?",
      pt: "Como as pessoas deixam presentes?",
    },
    a: {
      en: "Share your tree's link with anyone. They pick a gift box, write a message, and place it under your tree—no account needed.",
      es: "Comparte el link de tu árbol con quien quieras. Eligen una caja, escriben un mensaje y la dejan bajo tu árbol, sin crear cuenta.",
      pt: "Compartilhe o link da sua árvore. Eles escolhem uma caixa, escrevem uma mensagem e deixam debaixo da árvore, sem precisar de conta.",
    },
  },
  {
    category: "gifts",
    q: {
      en: "Who can read the messages?",
      es: "¿Quién puede leer los mensajes?",
      pt: "Quem pode ler as mensagens?",
    },
    a: {
      en: "Only you, with your secret 8-character access code. Guests can see the gift boxes around your tree, but not what's inside.",
      es: "Solo tú, con tu código secreto de acceso de 8 caracteres. Los invitados ven las cajas bajo el árbol, pero no lo que hay dentro.",
      pt: "Só você, com seu código de acesso secreto de 8 caracteres. Os convidados veem as caixas, mas não o que está dentro.",
    },
  },
  {
    category: "gifts",
    q: {
      en: "When do the gifts open?",
      es: "¿Cuándo se abren los regalos?",
      pt: "Quando os presentes abrem?",
    },
    a: {
      en: "On December 25. Until then, gifts stay wrapped under your tree.",
      es: "El 25 de diciembre. Hasta entonces, los regalos esperan envueltos bajo tu árbol.",
      pt: "No dia 25 de dezembro. Até lá, os presentes ficam embrulhados debaixo da sua árvore.",
    },
  },
  {
    category: "tree",
    q: {
      en: "How do I get back to my tree?",
      es: "¿Cómo vuelvo a mi árbol?",
      pt: "Como volto para a minha árvore?",
    },
    a: {
      en: "Tap \"Already have a tree? Open it with your code\" on the home page and enter your 6-character tree code and 8-character access code.",
      es: "Toca \"¿Ya tienes un árbol? Entra con tu código\" en la portada e introduce el código de tu árbol y tu código de acceso.",
      pt: "Toque em \"Já tem uma árvore? Entre com seu código\" na página inicial e digite o código da árvore e o código de acesso.",
    },
  },
  {
    category: "code",
    q: {
      en: "I lost my access code",
      es: "Perdí mi código de acceso",
      pt: "Perdi meu código de acesso",
    },
    a: {
      en: "Your access code is saved in the browser where you created the tree. Visit /codigo from that same browser to recover it.",
      es: "Tu código de acceso se guarda en el navegador donde creaste el árbol. Entra a /codigo desde ese mismo navegador para recuperarlo.",
      pt: "Seu código de acesso fica salvo no navegador onde você criou a árvore. Acesse /codigo no mesmo navegador para recuperá-lo.",
    },
  },
  {
    category: "gifts",
    q: {
      en: "How many gifts can a tree hold?",
      es: "¿Cuántos regalos caben en un árbol?",
      pt: "Quantos presentes cabem em uma árvore?",
    },
    a: {
      en: "As many as your friends send you! The tree arranges them neatly around the base.",
      es: "¡Todos los que te envíen tus amigos! El árbol los acomoda alrededor de la base.",
      pt: "Quantos seus amigos enviarem! A árvore organiza todos ao redor da base.",
    },
  },
  {
    category: "gifts",
    q: {
      en: "Can I delete a gift I left?",
      es: "¿Puedo borrar un regalo que dejé?",
      pt: "Posso apagar um presente que deixei?",
    },
    a: {
      en: "Right after leaving a gift, you get an option to undo it from the same browser.",
      es: "Justo después de dejar un regalo, tienes la opción de deshacerlo desde ese mismo navegador.",
      pt: "Logo depois de deixar um presente, você tem a opção de desfazer no mesmo navegador.",
    },
  },
  {
    category: "tree",
    q: {
      en: "Does it cost anything? Do I need an account?",
      es: "¿Cuesta algo? ¿Necesito cuenta?",
      pt: "Custa alguma coisa? Preciso de conta?",
    },
    a: {
      en: "It's completely free and no account is needed.",
      es: "Es completamente gratis y no necesitas crear una cuenta.",
      pt: "É totalmente grátis e não precisa de conta.",
    },
  },
];

export const UI_COPY = {
  en: {
    codeLabel: "EN",
    heroTitle: "Let your friends fill your tree.",
    heroLede: "They leave you gifts with a message inside. You open them on December 25.",
    makeMyTree: "Make my tree",
    haveTreePrefix: "Already have a tree?",
    haveTreeStrong: "Open it with your code",
    coffeePrefix: `Enjoying ${SITE_NAME}?`,
    coffeeStrong: "Support me with a donation",
    makeTitle: "Make your tree",
    makeStep: "Choose how it looks. You can change it any time.",
    yourName: "Your name",
    namePlaceholder: "Lucy",
    glaze: "Glaze",
    topper: "Topper",
    lights: "Lights",
    baubles: "Baubles",
    freeNote: "Free, no account needed.",
    openTitle: "Open your tree",
    openStep: "Paste your tree's link, or type its codes.",
    treeCode: "Tree code",
    treeCodeHint: "6 letters and numbers at the end of your tree's link. It's public: it's the one you share.",
    accessCode: "Access code",
    accessCodeOptional: "Only if it's yours",
    accessCodeHint: "8 letters and numbers, like ABCD-EFGH. We gave it to you when you made your tree, and it's secret. Without it you visit as a guest.",
    lostCode: "Lost your access code?",
    seeTree: "See the tree",
    helpTitle: "How it works",
    helpStep: "What people ask us most.",
    madeBy: "Made by Francis",
    filterAll: "All",
    filterGifts: "Gifts",
    filterTree: "My tree",
    filterCode: "My code",
  },
  es: {
    codeLabel: "ES",
    heroTitle: "Deja que tus amigos llenen tu árbol.",
    heroLede: "Te dejan regalos con un mensaje dentro. Los abres el 25 de diciembre.",
    makeMyTree: "Crear mi árbol",
    haveTreePrefix: "¿Ya tienes un árbol?",
    haveTreeStrong: "Entra con tu código",
    coffeePrefix: `¿Te gusta ${SITE_NAME}?`,
    coffeeStrong: "Apóyame con una donación",
    makeTitle: "Crea tu árbol",
    makeStep: "Elige cómo se ve. Puedes cambiarlo cuando quieras.",
    yourName: "Tu nombre",
    namePlaceholder: "Lucía",
    glaze: "Esmalte",
    topper: "Punta",
    lights: "Luces",
    baubles: "Esferas",
    freeNote: "Gratis, sin crear cuenta.",
    openTitle: "Abre tu árbol",
    openStep: "Pega el link de tu árbol o escribe sus códigos.",
    treeCode: "Código del árbol",
    treeCodeHint: "6 letras y números al final del link de tu árbol. Es público: es el que compartes.",
    accessCode: "Código de acceso",
    accessCodeOptional: "Solo si es tuyo",
    accessCodeHint: "8 letras y números, como ABCD-EFGH. Te lo dimos al crear tu árbol y es secreto. Sin él entras como invitado.",
    lostCode: "¿Perdiste tu código de acceso?",
    seeTree: "Ver el árbol",
    helpTitle: "Cómo funciona",
    helpStep: "Lo que más nos preguntan.",
    madeBy: "Hecho por Francis",
    filterAll: "Todo",
    filterGifts: "Regalos",
    filterTree: "Mi árbol",
    filterCode: "Mi código",
  },
  pt: {
    codeLabel: "PT",
    heroTitle: "Deixe seus amigos encherem sua árvore.",
    heroLede: "Eles deixam presentes com uma mensagem dentro. Você abre no dia 25 de dezembro.",
    makeMyTree: "Criar minha árvore",
    haveTreePrefix: "Já tem uma árvore?",
    haveTreeStrong: "Entre com seu código",
    coffeePrefix: `Gostando do ${SITE_NAME}?`,
    coffeeStrong: "Apoie com uma doação",
    makeTitle: "Crie sua árvore",
    makeStep: "Escolha o visual. Você pode mudar quando quiser.",
    yourName: "Seu nome",
    namePlaceholder: "Lúcia",
    glaze: "Esmalte",
    topper: "Topo",
    lights: "Luzes",
    baubles: "Bolas",
    freeNote: "Grátis, sem precisar de conta.",
    openTitle: "Abrir sua árvore",
    openStep: "Cole o link da sua árvore ou digite os códigos.",
    treeCode: "Código da árvore",
    treeCodeHint: "6 letras e números no final do link da sua árvore. É público: é o que você compartilha.",
    accessCode: "Código de acesso",
    accessCodeOptional: "Só se for sua",
    accessCodeHint: "8 letras e números, como ABCD-EFGH. Demos a você ao criar a árvore e é secreto. Sem ele você visita como convidado.",
    lostCode: "Perdeu seu código de acesso?",
    seeTree: "Ver a árvore",
    helpTitle: "Como funciona",
    helpStep: "O que mais nos perguntam.",
    madeBy: "Feito por Francis",
    filterAll: "Tudo",
    filterGifts: "Presentes",
    filterTree: "Minha árvore",
    filterCode: "Meu código",
  },
} as const;
