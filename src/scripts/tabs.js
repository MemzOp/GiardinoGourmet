//FEITO NA IA PARA COLOCAR O CARDÁPIO DE CADA ESTACÃO, COM BASE NO BOTÃO CLICADO

const menusBySeason = {
  morning: {
    theme: "theme-spring",
    heroImage: "src/assets/images/section-principal.svg",
    kitchenImage: "src/assets/images/cozinha.svg",
    label: "Primavera ° 07H ÀS 11H30",
    title: "A manhã floresce à mesa",
    description: "Pães quentinhos, frutas da estação e café passado sem pressa. Um começo de dia com gosto de coisa boa.",
    eyebrow: "DA NOSSA MANHÃ",
    menuTitle: "Mais cor, mais sabor",
    menuDescription: "Ingredientes frescos, preparos da casa e aquele tempinho extra para aproveitar.",
    dishes: [
      ["01° DA ESTAÇÃO", "Panquecas Americanas", "Frutas frescas, mel da casa e creme batido.", "R$ 32,00", "Servido das 7h às 11h30", "src/assets/images/cardapio3.svg"],
      ["02° DA ESTAÇÃO", "Ovos & pão de fermentação natural", "Ovos caipiras, ervas frescas e pão tostado.", "R$ 29,00", "Servido das 7h às 11h30", "src/assets/images/cardapio1.svg"],
      ["03° DA ESTAÇÃO", "Bowl de frutas & granola", "Iogurte artesanal, frutas do dia e granola crocante.", "R$ 26,00", "Servido das 7h às 11h30", "src/assets/images/cardapio2.svg"]
    ]
  },
  lunch: {
    theme: "theme-summer",
    heroImage: "src/assets/images/section-principal-verao.svg",
    kitchenImage: "src/assets/images/cozinha-verao.svg",
    label: "Verão ° 12H ÀS 18H30",
    title: "O verão chega à mesa",
    description: "Um almoço leve e cheio de frescor, com ingredientes da estação e sabores para aproveitar a tarde.",
    eyebrow: "DO NOSSO ALMOÇO",
    menuTitle: "Frescor para aproveitar",
    menuDescription: "Pratos preparados para uma pausa gostosa, do meio-dia até o fim da tarde.",
    dishes: [
      ["01° DA ESTAÇÃO", "Salada de verão", "Folhas, tomate, frutas frescas e molho da casa.", "R$ 38,00", "Servido das 12h às 18h30", "src/assets/images/cardapio3-verao.svg"],
      ["02° DA ESTAÇÃO", "Massa ao pomodoro fresco", "Massa da casa, tomates maduros, manjericão e parmesão.", "R$ 46,00", "Servido das 12h às 18h30", "src/assets/images/cardapio1-verao.svg"],
      ["03° DA ESTAÇÃO", "Peixe grelhado do dia", "Peixe, legumes da estação e ervas frescas.", "R$ 54,00", "Servido das 12h às 18h30", "src/assets/images/cardapio2-verao.svg"]
    ]
  },
  night: {
    theme: "theme-winter",
    heroImage: "src/assets/images/section-principal-inverno.svg",
    kitchenImage: "src/assets/images/cozinha-inverno.svg",
    label: "Inverno ° 18H30 ÀS 23H",
    title: "A noite pede aconchego",
    description: "Quando esfria, a mesa ganha pratos quentes, massas feitas na casa e bons momentos para compartilhar.",
    eyebrow: "DA NOSSA NOITE",
    menuTitle: "Sabores para ficar",
    menuDescription: "Receitas acolhedoras e ingredientes da estação para acompanhar a noite sem pressa.",
    dishes: [
      ["01° DA ESTAÇÃO", "Sopa cremosa da estação", "Legumes assados, ervas e pão artesanal tostado.", "R$ 34,00", "Servido das 18h30 às 23h", "src/assets/images/cardapio3-inverno.svg"],
      ["02° DA ESTAÇÃO", "Ravioli de ricota & ervas", "Massa fresca recheada, manteiga dourada e sálvia.", "R$ 52,00", "Servido das 18h30 às 23h", "src/assets/images/cardapio1-inverno.svg"],
      ["03° DA ESTAÇÃO", "Risoto de cogumelos", "Arroz arbóreo, cogumelos e parmesão.", "R$ 58,00", "Servido das 18h30 às 23h", "src/assets/images/cardapio2-inverno.svg"]
    ]
  }
};

const tabs = document.querySelectorAll(".season-tab");
const cards = document.querySelectorAll("[data-menu-card]");
const heroImage = document.querySelector(".section-info-direita img");
const kitchenImage = document.querySelector(".section-cozinha-imagem-esquerda img");

function showMenu(season) {
  const menu = menusBySeason[season];
  if (!menu) return;

  document.body.classList.remove("theme-spring", "theme-summer", "theme-winter");
  document.body.classList.add(menu.theme);

  if (heroImage) heroImage.src = menu.heroImage;
  if (kitchenImage) kitchenImage.src = menu.kitchenImage;

  document.querySelector("#season-label").textContent = menu.label;
  document.querySelector("#hero-title").textContent = menu.title;
  document.querySelector("#hero-description").textContent = menu.description;
  document.querySelector("#menu-eyebrow").textContent = menu.eyebrow;
  document.querySelector("#menu-title").textContent = menu.menuTitle;
  document.querySelector("#menu-description").textContent = menu.menuDescription;

  tabs.forEach((tab) => {
    tab.setAttribute("aria-pressed", String(tab.dataset.season === season));
  });

  cards.forEach((card, index) => {
    const dish = menu.dishes[index];
    if (!dish) return;
    const paragraphs = card.querySelectorAll(":scope > p");
    card.querySelector("h3").textContent = dish[1];
    if (paragraphs[0]) paragraphs[0].textContent = dish[0];
    const details = card.querySelector(".cardapio-details p");
    if (details) details.textContent = dish[2];
    const priceDetails = card.querySelectorAll(".cardapio-preco-details p");
    if (priceDetails[0]) priceDetails[0].textContent = dish[3];
    if (priceDetails[1]) priceDetails[1].textContent = dish[4];
    const image = card.querySelector("img");
    if (image) image.src = dish[5];
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => showMenu(tab.dataset.season));
});

showMenu("morning");
