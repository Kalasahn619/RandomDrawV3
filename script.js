// Get custom suit order from UI
function getCustomSuitOrder() {
  const suitList = document.getElementById("suitOrderList");
  return Array.from(suitList.children).map(li => li.getAttribute("data-suit"));
}

// Create a 40-card deck: Ace (1) to 10 of each suit
function createDeck() {
  const suits = getCustomSuitOrder();
  const deck = [];
  for (let suit of suits) {
    for (let value = 1; value <= 10; value++) {
      deck.push({ suit, value });
    }
  }
  return deck;
}

// Draw 6 unique cards from the deck
function drawUniqueCards(deck, count = 6) {
  const shuffled = deck.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

// Convert card to codex value based on current suit order
function cardToRealNumber(card) {
  const suitOrder = getCustomSuitOrder();
  const suitIndex = suitOrder.indexOf(card.suit);
  if (suitIndex === -1) return null;
  return card.value + suitIndex * 10;
}

// Compare original vs remapped codex values
function compareCodexValues(originalCards, remappedCards) {
  const deltaTable = document.getElementById("deltaTable");
  deltaTable.innerHTML = "";

  const table = document.createElement("table");
  table.className = "delta-table";

  const header = document.createElement("tr");
  header.innerHTML = "<th>Card</th><th>Original Codex</th><th>Remapped Codex</th><th>Δ</th>";
  table.appendChild(header);

  const originalSuitOrder = ["♠", "♣", "♥", "♦"];

  for (let i = 0; i < originalCards.length; i++) {
    const card = originalCards[i];
    const origCodex = card.value + originalSuitOrder.indexOf(card.suit) * 10;
    const remapCodex = cardToRealNumber(card);
    const delta = remapCodex - origCodex;
    const deltaClass = delta > 0 ? 'delta-up' : delta < 0 ? 'delta-down' : 'delta-neutral';

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${card.value}${card.suit}</td>
      <td>${origCodex}</td>
      <td>${remapCodex}</td>
      <td class="${deltaClass}">${delta}</td>
    `;
    table.appendChild(row);
  }

  deltaTable.appendChild(table);
}

// Display drawn cards with flip animation
function displayCards(cards) {
  const cardDisplay = document.getElementById("cardDisplay");
  cardDisplay.innerHTML = "";

  cards.forEach((card, index) => {
    const isRed = card.suit === "♥" || card.suit === "♦";
    const suitClass = isRed ? "red" : "black";

    const cardElement = document.createElement("div");
    cardElement.classList.add("card", suitClass);

    const cardContent = document.createElement("div");
    cardContent.classList.add("card-content");

    const topLeft = document.createElement("div");
    topLeft.classList.add("corner", "top-left");
    topLeft.textContent = `${card.value}${card.suit}`;

    const bottomRight = document.createElement("div");
    bottomRight.classList.add("corner", "bottom-right");
    bottomRight.textContent = `${card.value}${card.suit}`;

    const centerSuit = document.createElement("div");
    centerSuit.classList.add("center-suit");
    centerSuit.textContent = card.suit;

    cardContent.appendChild(topLeft);
    cardContent.appendChild(bottomRight);
    cardContent.appendChild(centerSuit);
    cardElement.appendChild(cardContent);
    cardDisplay.appendChild(cardElement);

    // Flip animation with staggered delay
    setTimeout(() => {
      cardElement.classList.add("flip-in");
    }, 50 + index * 100);
  });
}

// Draw a random number (1–10)
function drawRandomNumber() {
  return Math.floor(Math.random() * 10) + 1;
}

// Display random number
function displayNumber(number) {
  document.getElementById("numberDisplay").textContent = number;
}

// Run 500 simulations and display first result
function runSimulations(numSimulations = 500) {
  const historyLog = document.getElementById("historyLog");
  let firstDrawCards = null;
  let firstDrawNumber = null;

  for (let i = 0; i < numSimulations; i++) {
    const deck = createDeck();
    const drawnCards = drawUniqueCards(deck, 6);
    const randomNumber = drawRandomNumber();
    if (i === 0) {
      firstDrawCards = drawnCards;
      firstDrawNumber = randomNumber;
    }
  }

  const entry = document.createElement("li");

  const drawLine = document.createElement("div");
  drawLine.textContent = "Draw: ";
  firstDrawCards.forEach(card => {
    const isRed = card.suit === "♥" || card.suit === "♦";
    const colorClass = isRed ? "red-suit" : "black-suit";
    const span = document.createElement("span");
    span.className = colorClass;
    span.textContent = `${card.value}${card.suit}`;
    span.style.marginRight = "4px";
    drawLine.appendChild(span);
  });

  const numberLine = document.createElement("div");
  numberLine.textContent = `Number: ${firstDrawNumber}`;

  const realNumbersDiv = document.createElement("div");
  realNumbersDiv.textContent = `Real Numbers: ${firstDrawCards.map(cardToRealNumber).join(" ")}`;

  entry.appendChild(drawLine);
  entry.appendChild(numberLine);
  entry.appendChild(realNumbersDiv);
  historyLog.appendChild(entry);

  displayCards(firstDrawCards);
  displayNumber(firstDrawNumber);
}

// Reset display
function resetApp() {
  document.getElementById("cardDisplay").innerHTML = "";
  document.getElementById("numberDisplay").textContent = "";
  document.getElementById("historyLog").innerHTML = "";
}

// Save custom suit order and show codex delta
function saveSuitOrder() {
  const order = getCustomSuitOrder();
  alert("Suit order saved: " + order.join(", "));
  document.getElementById("suitOrderControl").style.display = "none";

  const deck = createDeck();
  const originalCards = drawUniqueCards(deck, 6);
  const remappedCards = originalCards.map(card => ({ ...card }));

  compareCodexValues(originalCards, remappedCards);
  resetApp();
}

// Event listeners
document.getElementById("drawButton").addEventListener("click", () => {
  const deck = createDeck();
  const drawnCards = drawUniqueCards(deck, 6);
  const randomNumber = drawRandomNumber();

  displayCards(drawnCards);
  displayNumber(randomNumber);

  const historyLog = document.getElementById("historyLog");
  const entry = document.createElement("li");

  const drawLine = document.createElement("div");
  drawLine.textContent = "Draw: ";
  drawnCards.forEach(card => {
    const isRed = card.suit === "♥" || card.suit === "♦";
    const colorClass = isRed ? "red-suit" : "black-suit";
    const span = document.createElement("span");
    span.className = colorClass;
    span.textContent = `${card.value}${card.suit}`;
    span.style.marginRight = "4px";
    drawLine.appendChild(span);
  });

  const numberLine = document.createElement("div");
  numberLine.textContent = `Number: ${randomNumber}`;

  const realNumbersDiv = document.createElement("div");
  realNumbersDiv.textContent = `Real Numbers: ${drawnCards.map(cardToRealNumber).join(" ")}`;

  entry.appendChild(drawLine);
  entry.appendChild(numberLine);
  entry.appendChild(realNumbersDiv);
  historyLog.prepend(entry);
});

document.getElementById("simulateButton").addEventListener("click", () => {
  runSimulations(500);
});

document.getElementById("saveSuitOrderButton").addEventListener("click", saveSuitOrder);

document.getElementById("resetButton").addEventListener("click", () => {
  resetApp();
  document.getElementById("suitOrderControl").style.display = "";
});

// Drag-and-drop suit order
const suitOrderList = document.getElementById("suitOrderList");
let draggedItem = null;

suitOrderList.addEventListener("dragstart", function (e) {
  draggedItem = e.target;
  e.dataTransfer.effectAllowed = "move";
  draggedItem.classList.add("dragging");
});

suitOrderList.addEventListener("dragend", function () {
  if (draggedItem) draggedItem.classList.remove("dragging");
  draggedItem = null;
});

suitOrderList.addEventListener("dragover", function (e) {
  e.preventDefault();
  const target = e.target.closest("li");
  if (target && target !== draggedItem) {
    target.classList.add("drag-over");
  }
});

new Sortable(suitContainer, {
  animation: 150,
  onEnd: function (evt) {
    const newOrder = Array.from(suitContainer.children).map(el => el.dataset.suit);
    updateCodex(newOrder); // Your function to remap suits
  }
});

function updateCodex(suits) {
  const codex = {};
  suits.forEach((suit, index) => {
    codex[suit] = Array.from({ length: 10 }, (_, i) => i + 1 + index * 10);
  });
  // Save codex to app state
}
const suitContainer = document.getElementById('suitContainer');

new Sortable(suitContainer, {
  animation: 150,
  onEnd: function () {
    const newOrder = Array.from(suitContainer.children).map(el => el.dataset.suit);
    updateCodex(newOrder);
  }
});

function updateCodex(suits) {
  const codex = {};
  suits.forEach((suit, index) => {
    codex[suit] = Array.from({ length: 10 }, (_, i) => i + 1 + index * 10);
  });
  console.log("Updated codex:", codex);
  // Optionally update UI or save to localStorage
}

document.getElementById('saveSuitOrderBtn').addEventListener('click', () => {
  const suitOrder = Array.from(suitContainer.children).map(el => el.dataset.suit);
  localStorage.setItem('suitOrder', JSON.stringify(suitOrder));
});
document.addEventListener("DOMContentLoaded", () => {
  const suitList = document.getElementById("suitOrderList");

  new Sortable(suitList, {
    animation: 150,
    onEnd: function () {
      const newOrder = Array.from(suitList.children).map(li => li.dataset.suit);
      console.log("New suit order:", newOrder);
      updateCodex(newOrder);
    }
  });

  document.getElementById("saveSuitOrderButton").addEventListener("click", () => {
    const suitOrder = Array.from(suitList.children).map(li => li.dataset.suit);
    localStorage.setItem("suitOrder", JSON.stringify(suitOrder));
    alert("Suit order saved!");
  });

  function updateCodex(suits) {
    const codex = {};
    suits.forEach((suit, index) => {
      codex[suit] = Array.from({ length: 10 }, (_, i) => i + 1 + index * 10);
    });
    console.log("Updated codex:", codex);
    // You can now use `codex` in your draw/simulation logic
  }
});

suitOrderList.addEventListener("dragleave", function (e) {
  const target = e.target.closest("li");
  if (target) {
    target.classList.remove("drag-over");
  }
});
const cardElement = document.createElement("div");
cardElement.classList.add("card", suitClass);

// Create card inner container
const cardInner = document.createElement("div");
cardInner.classList.add("card-inner");

// Create card front
const cardFront = document.createElement("div");
cardFront.classList.add("card-face", "card-front");

const topLeft = document.createElement("div");
topLeft.classList.add("corner", "top-left");
topLeft.textContent = `${card.value}${card.suit}`;

const bottomRight = document.createElement("div");
bottomRight.classList.add("corner", "bottom-right");
bottomRight.textContent = `${card.value}${card.suit}`;

const centerSuit = document.createElement("div");
centerSuit.classList.add("center-suit");
centerSuit.textContent = card.suit;

cardFront.appendChild(topLeft);
cardFront.appendChild(bottomRight);
cardFront.appendChild(centerSuit);

// Create card back
const cardBack = document.createElement("div");
cardBack.classList.add("card-face", "card-back");

// Add inner to card
cardInner.appendChild(cardFront);
cardInner.appendChild(cardBack);
cardElement.appendChild(cardInner);
cardDisplay.appendChild(cardElement);

// Trigger flip
setTimeout(() => {
  cardElement.classList.add("flipped");
}, 50 + index * 100);
document.addEventListener("DOMContentLoaded", () => {
  const suitOrderList = document.getElementById("suitOrderList");
  let draggedItem = null;

  // 🔁 Native Drag-and-Drop for Suit Reordering
 
suitOrderList.addEventListener("dragstart", function(e) {
  draggedItem = e.target;
  e.dataTransfer.effectAllowed = "move";
  draggedItem.classList.add("dragging");
});


 


  suitOrderList.addEventListener("dragover", function(e) {
    e.preventDefault();
    const target = e.target.closest("li");
    if (target && target !== draggedItem) {
      target.classList.add("drag-over");
    }
  });
  suitOrderList.addEventListener("dragend", () => {
    if (draggedItem) draggedItem.classList.remove("dragging");
    draggedItem = null;
  });  

  suitOrderList.addEventListener("dragleave", e => {
    const target = e.target.closest("li");
    if (target) target.classList.remove("drag-over");
  });

 
suitOrderList.addEventListener("drop", function(e) {
  e.preventDefault();
  const target = e.target.closest("li");
  if (target && target !== draggedItem) {
    target.classList.remove("drag-over");
    suitOrderList.insertBefore(draggedItem, target);
  }

  function getCustomSuitOrder() {
    const suitList = document.getElementById("suitOrderList");
    return Array.from(suitList.children).map(li => li.getAttribute("data-suit"));
  }
  

  // 🧠 Utility Functions
  function getCustomSuitOrder() {
    return Array.from(suitOrderList.children).map(li => li.getAttribute("data-suit"));
  }

  function createDeck() {
    const suits = getCustomSuitOrder();
    const deck = [];
    suits.forEach((suit, index) => {
      for (let value = 1; value <= 10; value++) {
        deck.push({ suit, value });
      }
    });
    return deck;
  }

  function drawUniqueCards(deck, count = 6) {
    return deck.sort(() => 0.5 - Math.random()).slice(0, count);
  }

  function drawRandomNumber() {
    return Math.floor(Math.random() * 10) + 1;
  }

  function cardToRealNumber(card) {
    const suitOrder = getCustomSuitOrder();
    const suitIndex = suitOrder.indexOf(card.suit);
    return card.value + suitIndex * 10;
  }

  function displayCards(cards) {
    const cardDisplay = document.getElementById("cardDisplay");
    cardDisplay.innerHTML = cards.map(card => {
      const suitClass = (card.suit === "♥" || card.suit === "♦") ? "red-suit" : "black-suit";
      return `<div class="card ${suitClass}">${card.value}${card.suit}</div>`;
    }).join("");
  }

  function displayNumber(number) {
    document.getElementById("numberDisplay").textContent = number;
  }

    function logHistory(cards, number) {
      const historyLog = document.getElementById("historyLog");
      const entry = document.createElement("li");

      const drawHtml = cards.map(card => {
        const suitClass = (card.suit === "♥" || card.suit === "♦") ? "red-suit" : "black-suit";
        return `<span class="${suitClass}">${card.value}${card.suit}</span>`;
      }).join(" ");

      const realNumbers = cards.map(cardToRealNumber).join(" ");
      entry.innerHTML = `Draw: ${drawHtml} | Powerball: <span>${number}</span><br>Real Numbers: ${realNumbers}`;
      historyLog.prepend(entry);
    }

    // 🎯 Event Listeners
    document.getElementById("drawButton").addEventListener("click", () => {
      const deck = createDeck();
      const cards = drawUniqueCards(deck);
      const number = drawRandomNumber();
      displayCards(cards);
      displayNumber(number);
      logHistory(cards, number);
    });

    document.getElementById("simulateButton").addEventListener("click", () => {
      const deck = createDeck();
      const cards = drawUniqueCards(deck);
      const number = drawRandomNumber();
      displayCards(cards);
      displayNumber(number);
      logHistory(cards, number);
    });

    document.getElementById("resetButton").addEventListener("click", () => {
      document.getElementById("cardDisplay").innerHTML = "";
      document.getElementById("numberDisplay").textContent = "";
      document.getElementById("historyLog").innerHTML = "";
      document.getElementById("suitOrderControl").style.display = "";
    });

    document.getElementById("saveSuitOrderButton").addEventListener("click", () => {
      const order = getCustomSuitOrder();
      alert("Suit order saved: " + order.join(", "));
      document.getElementById("suitOrderControl").style.display = "none";
    });
  });
});
