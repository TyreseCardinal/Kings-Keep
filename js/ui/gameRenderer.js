import {
  getCardImagePath,
  CARD_BACK_IMAGE,
} from "../data/cardAssets.js";

// =============================================
// CARD LABEL
// =============================================

function getCardLabel(card) {
  if (!card) {
    return "";
  }

  const rankLabels = {
    ace: "A",
    jack: "J",
    queen: "Q",
    king: "K",
    joker: "Joker",
  };

  const suitSymbols = {
    hearts: "♥",
    diamonds: "♦",
    clubs: "♣",
    spades: "♠",
  };

  const rank = rankLabels[card.rank] ?? card.rank;
  const suit = suitSymbols[card.suit] ?? "";

  return `${rank}${suit}`;
}

// =============================================
// CREATE CARD ELEMENT
// =============================================

function createCardElement(card, className = "card") {
  const cardElement = document.createElement("div");

  cardElement.classList.add(className);

  const imagePath = getCardImagePath(card);

  // CARD ARTWORK

  if (imagePath) {
    const imageElement = document.createElement("img");

    imageElement.src = imagePath;
    imageElement.alt = getCardLabel(card);

    imageElement.classList.add("card-image");

    cardElement.append(imageElement);
  }

  // PLACEHOLDER FOR MISSING ARTWORK

  else {
    cardElement.textContent = getCardLabel(card);
  }

  return cardElement;
}

// =============================================
// CREATE CARD BACK ELEMENT
// =============================================

function createCardBackElement(className = "tower-slot") {
  const cardElement = document.createElement("div");

  cardElement.classList.add(className);

  const imageElement = document.createElement("img");

  imageElement.src = CARD_BACK_IMAGE;
  imageElement.alt = "Face-down card";

  imageElement.classList.add("card-image");

  cardElement.append(imageElement);

  return cardElement;
}

// =============================================
// PLAYER NUMBER HAND
// =============================================

function renderPlayerHand(player) {
  const handElement = document.querySelector("#player-hand");

  handElement.innerHTML = "";

  for (const card of player.hand) {
    const cardElement = createCardElement(card);

    handElement.append(cardElement);
  }
}

// =============================================
// PLAYER SPECIAL HAND
// =============================================

function renderPlayerSpecialHand(player) {
  const handElement = document.querySelector("#player-special-hand");

  handElement.innerHTML = "";

  for (const card of player.specialHand) {
    const cardElement = createCardElement(card);

    handElement.append(cardElement);
  }
}

// =============================================
// NORMAL TOWER CARD
// =============================================

function createTowerCardElement(card) {
  const cardElement = createCardElement(card, "tower-slot");

  if (card.rank === "king") {
    cardElement.classList.add("king-slot");
  }

  return cardElement;
}

// =============================================
// ACTIVE WALL TOWER POSITION
// =============================================

function createActiveWallElement(player, side) {
  const wallState = player.activeWallState;

  const activeWall = player.tower[0];

  // ACTIVE DEFENSE CONTAINER

  const activeDefenseElement = document.createElement("div");

  activeDefenseElement.classList.add(
    "tower-active-defense",
    `${side}-active-defense`,
  );

  // ACTIVE WALL

  const wallElement = createTowerCardElement(activeWall);

  wallElement.classList.add("active-wall-card");

  // FORTIFICATION

  const fortificationElement = document.createElement("div");

  fortificationElement.classList.add("fortification-slot");

  if (wallState?.fortification) {
    fortificationElement.textContent = getCardLabel(
      wallState.fortification.card,
    );
  }

  // WALL HP

  const hpElement = document.createElement("span");

  hpElement.classList.add("wall-hp");

  hpElement.textContent = `HP: ${wallState?.currentHp ?? ""}`;

  // PLAYER LAYOUT

  if (side === "player") {
    activeDefenseElement.append(
      wallElement,
      fortificationElement,
      hpElement,
    );
  }

  // ENEMY LAYOUT

  if (side === "enemy") {
    activeDefenseElement.append(
      hpElement,
      fortificationElement,
      wallElement,
    );
  }

  return activeDefenseElement;
}

// =============================================
// PLAYER TOWER
// =============================================

function renderPlayerTower(player) {
  const towerElement = document.querySelector("#player-tower");

  towerElement.innerHTML = "";

  const cards = [...player.tower].reverse();

  for (const card of cards) {

    // ACTIVE WALL

    if (card === player.tower[0]) {
      const activeDefenseElement = createActiveWallElement(
        player,
        "player",
      );

      towerElement.append(activeDefenseElement);

      continue;
    }

    // KING

    if (card.rank === "king") {
      towerElement.append(createTowerCardElement(card));

      continue;
    }

    // HIDDEN WALL

    towerElement.append(createCardBackElement());
  }
}

// =============================================
// ENEMY TOWER
// =============================================

function renderEnemyTower(player) {
  const towerElement = document.querySelector("#enemy-tower");

  towerElement.innerHTML = "";

  for (const card of player.tower) {

    // ACTIVE WALL

    if (card === player.tower[0]) {
      const activeDefenseElement = createActiveWallElement(
        player,
        "enemy",
      );

      towerElement.append(activeDefenseElement);

      continue;
    }

    // KING

    if (card.rank === "king") {
      towerElement.append(createTowerCardElement(card));

      continue;
    }

    // HIDDEN WALL

    towerElement.append(createCardBackElement());
  }
}

// =============================================
// DRAW / DEAD PILES
// =============================================

function renderPiles(game) {
  const drawPileElement = document.querySelector("#draw-pile");

  const deadPileElement = document.querySelector("#dead-pile");

  drawPileElement.textContent = `Draw\n${game.drawPile.length}`;

  deadPileElement.textContent = `Dead\n${game.deadPile.length}`;
}

// =============================================
// RENDER GAME
// =============================================

export function renderGame(game) {

  // PLAYER HANDS

  renderPlayerHand(game.playerA);

  renderPlayerSpecialHand(game.playerA);

  // TOWERS

  renderPlayerTower(game.playerA);

  renderEnemyTower(game.playerB);

  // PILES

  renderPiles(game);
}