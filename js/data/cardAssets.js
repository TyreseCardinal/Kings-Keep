// =============================================
// CARD ASSET CONFIGURATION
// =============================================

const CARD_ASSET_PATH = "assets/cards/";

export const CARD_BACK_IMAGE =
  `${CARD_ASSET_PATH}red_card_back.png`;

// =============================================
// CARD RANK FILENAMES
// =============================================

const RANK_FILENAMES = {
  ace: "ace",
  jack: "jack",
  queen: "queen",
  king: "king",
};

// =============================================
// GET CARD IMAGE PATH
// =============================================

export function getCardImagePath(card) {
  if (!card || !card.suit || !card.rank) {
    return null;
  }

  // Jokers currently have no artwork.

  if (card.rank === "joker") {
    return null;
  }

  const suit = card.suit.toLowerCase();
  const rank = String(card.rank).toLowerCase();

  // Validate Suit

  const validSuits = [
    "hearts",
    "diamonds",
    "clubs",
    "spades",
  ];

  if (!validSuits.includes(suit)) {
    return null;
  }

  // Determine Filename Rank

  const filenameRank =
    RANK_FILENAMES[rank] ?? rank;

  // Construct Image Path

  return `${CARD_ASSET_PATH}${suit}/${suit} (${filenameRank}).png`;
}