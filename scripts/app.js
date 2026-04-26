const brawlerGrid = document.querySelector(".brawlerGrid");

function renderCard(lista) {
  let cardBrawlers = "";

  lista.forEach((brawler) => {
    cardBrawlers += `
      <div class="card">
        <img src="${brawler.image}" alt="${brawler.name}"/>
        <h2>${brawler.name}</h2>
        <p>${brawler.dataClass}</p>
        <p>${brawler.rarity}</p>
      </div>
      `;
  });

  return (brawlerGrid.innerHTML = cardBrawlers);
}

renderCard(brawlers);

const buscaInput = document.getElementById;

function buscaBrawlers(selecao) {}
