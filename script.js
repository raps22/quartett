// ---------------------------
// 1. Kartendaten
// ---------------------------

const jets = [
    {
        name: "Messerschmitt Me 262",
        img: "https://upload.wikimedia.org/wikipedia/commons/2/27/Me_262_flight_show_at_ILA_2006.jpg",
        speed: 870,
        span: 12.6,
        length: 10.6,
        weight: 6400,
        power: 2,
        ceiling: 11450,
        range: 1050
    },
    {
        name: "Gloster Meteor",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 965,
        span: 11.3,
        length: 12.6,
        weight: 6500,
        power: 2,
        ceiling: 13000,
        range: 1050
    },
    {
        name: "F-86 Sabre",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 1106,
        span: 11.3,
        length: 11.4,
        weight: 7500,
        power: 1,
        ceiling: 15000,
        range: 1600
    },
    {
        name: "MiG-15",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 1075,
        span: 10.1,
        length: 10.1,
        weight: 5000,
        power: 1,
        ceiling: 15500,
        range: 1200
    },
    {
        name: "F-100 Super Sabre",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 1390,
        span: 11.8,
        length: 15.2,
        weight: 12000,
        power: 1,
        ceiling: 15000,
        range: 3200
    },
    {
        name: "MiG-19",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 1450,
        span: 9.0,
        length: 12.5,
        weight: 8800,
        power: 2,
        ceiling: 17500,
        range: 1400
    },
    {
        name: "F-104 Starfighter",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 2125,
        span: 6.7,
        length: 16.7,
        weight: 13000,
        power: 1,
        ceiling: 17000,
        range: 1600
    },
    {
        name: "MiG-21",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 2175,
        span: 7.2,
        length: 15.8,
        weight: 10400,
        power: 1,
        ceiling: 19000,
        range: 1210
    },
    {
        name: "F-4 Phantom II",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 2370,
        span: 11.7,
        length: 19.2,
        weight: 28000,
        power: 2,
        ceiling: 18300,
        range: 2600
    },
    {
        name: "MiG-23",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 2440,
        span: 14.0,
        length: 16.7,
        weight: 18000,
        power: 1,
        ceiling: 18000,
        range: 1500
    },
    {
        name: "F-14 Tomcat",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 2485,
        span: 19.5,
        length: 19.1,
        weight: 33000,
        power: 2,
        ceiling: 17000,
        range: 3000
    },
    {
        name: "MiG-25",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 3000,
        span: 14.0,
        length: 23.8,
        weight: 36000,
        power: 2,
        ceiling: 24000,
        range: 1600
    },
    {
        name: "F-15 Eagle",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 2650,
        span: 13.1,
        length: 19.4,
        weight: 20000,
        power: 2,
        ceiling: 20000,
        range: 3900
    },
    {
        name: "MiG-29",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 2450,
        span: 11.4,
        length: 17.3,
        weight: 18000,
        power: 2,
        ceiling: 18000,
        range: 1500
    },
    {
        name: "F-16 Fighting Falcon",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 2400,
        span: 9.8,
        length: 15.0,
        weight: 12000,
        power: 1,
        ceiling: 15000,
        range: 4200
    },
    {
        name: "Su-27 Flanker",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 2500,
        span: 14.7,
        length: 21.9,
        weight: 23000,
        power: 2,
        ceiling: 19000,
        range: 3500
    },
    {
        name: "F/A-18 Hornet",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 1915,
        span: 12.3,
        length: 17.1,
        weight: 16800,
        power: 2,
        ceiling: 15200,
        range: 2346
    },
    {
        name: "MiG-31",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 3000,
        span: 13.5,
        length: 22.7,
        weight: 41000,
        power: 2,
        ceiling: 20600,
        range: 3000
    },
    {
        name: "F-117 Nighthawk",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 1100,
        span: 13.2,
        length: 20.1,
        weight: 24000,
        power: 2,
        ceiling: 13700,
        range: 1850
    },
    {
        name: "Su-33",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 2300,
        span: 14.7,
        length: 21.9,
        weight: 33000,
        power: 2,
        ceiling: 17000,
        range: 3000
    },
    {
        name: "F-22 Raptor",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 2410,
        span: 13.6,
        length: 18.9,
        weight: 19700,
        power: 2,
        ceiling: 20000,
        range: 2960
    },
    {
        name: "Eurofighter Typhoon",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 2495,
        span: 10.9,
        length: 15.9,
        weight: 11000,
        power: 2,
        ceiling: 19800,
        range: 2900
    },
    {
        name: "Su-35",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 2400,
        span: 15.3,
        length: 21.9,
        weight: 19000,
        power: 2,
        ceiling: 18000,
        range: 3600
    },
    {
        name: "F-35 Lightning II",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/F-86F.jpg/1280px-F-86F.jpg",
        speed: 1930,
        span: 10.7,
        length: 15.7,
        weight: 13500,
        power: 1,
        ceiling: 15000,
        range: 2200
    }
];



// ---------------------------
// 2. Variablen
// ---------------------------

let players = [];
let currentCards = [];
let cpuCount = 1;

// ---------------------------
// 3. UI-Elemente
// ---------------------------

const startBtn = document.getElementById("startGameBtn");
const cpuSelect = document.getElementById("cpuCount");
const gameArea = document.getElementById("game-area");
const playerCardDiv = document.getElementById("player-card");
const attributeSelection = document.getElementById("attribute-selection");
const attributeButtons = document.getElementById("attribute-buttons");
const resultArea = document.getElementById("result-area");
const nextRoundBtn = document.getElementById("nextRoundBtn");

// ---------------------------
// 4. Spiel starten
// ---------------------------

startBtn.addEventListener("click", () => {
    cpuCount = parseInt(cpuSelect.value);
    startGame();
});

function startGame() {
    gameArea.classList.remove("hidden");

    // Deck mischen
    const deck = [...jets];
    deck.sort(() => Math.random() - 0.5);

    // Spieler erstellen
    players = [];
    players.push({ name: "Du", deck: [] });

    for (let i = 1; i <= cpuCount; i++) {
        players.push({ name: "CPU " + i, deck: [] });
    }

    // Karten verteilen
    let index = 0;
    while (deck.length > 0) {
        players[index].deck.push(deck.pop());
        index = (index + 1) % players.length;
    }

    nextRound();
}

// ---------------------------
// 5. Runde starten
// ---------------------------

function nextRound() {
    resultArea.classList.add("hidden");
    nextRoundBtn.classList.add("hidden");

    currentCards = players.map(p => p.deck.shift());

    showPlayerCard(currentCards[0]);
    showAttributeButtons();

    showCpuCards(true, attribute);
    updateStats();
}

function showPlayerCard(card) {
    playerCardDiv.innerHTML = `
        <div class="card">
            <img src="${card.img}">
            <h3>${card.name}</h3>
            <ul>
                <li>Höchstgeschwindigkeit: ${card.speed} km/h</li>
                <li>Spannweite: ${card.span} m</li>
                <li>Länge: ${card.length} m</li>
                <li>Gewicht: ${card.weight} kg</li>
                <li>Leistung: ${card.power} Triebwerke</li>
                <li>Dienstgipfelhöhe: ${card.ceiling} m</li>
                <li>Reichweite: ${card.range} km</li>
            </ul>
        </div>
    `;
}

function showAttributeButtons() {
    attributeSelection.classList.remove("hidden");

    const attributes = [
        { key: "speed", label: "Höchstgeschwindigkeit" },
        { key: "span", label: "Spannweite" },
        { key: "length", label: "Länge" },
        { key: "weight", label: "Gewicht" },
        { key: "power", label: "Leistung" },
        { key: "ceiling", label: "Dienstgipfelhöhe" },
        { key: "range", label: "Reichweite" }
    ];

    attributeButtons.innerHTML = "";

    attributes.forEach(attr => {
        const btn = document.createElement("button");
        btn.textContent = attr.label;
        btn.onclick = () => evaluateRound(attr.key);
        attributeButtons.appendChild(btn);
    });
}

// ---------------------------
// 6. Runde auswerten
// ---------------------------

function evaluateRound(attribute) {
    attributeSelection.classList.add("hidden");

    const values = currentCards.map(c => c[attribute]);
    const max = Math.max(...values);
    const winnerIndex = values.indexOf(max);

    const winner = players[winnerIndex];

    resultArea.classList.remove("hidden");
    resultArea.innerHTML = `<h3>${winner.name} gewinnt die Runde!</h3>`;

    // Gewinner bekommt alle Karten
    winner.deck.push(...currentCards);

    nextRoundBtn.classList.remove("hidden");
}

function showCpuCards(reveal = false, winningAttribute = null) {
    const cpuDiv = document.getElementById("cpu-cards");
    cpuDiv.innerHTML = "";

    for (let i = 1; i < currentCards.length; i++) {
        const card = currentCards[i];

        const div = document.createElement("div");
        div.classList.add("card");

        if (!reveal) {
            div.classList.add("cpu-card-hidden");
            div.innerHTML = `<h3>CPU ${i} – Karte verdeckt</h3>`;
        } else {
            div.classList.add("cpu-card-revealed");

            div.innerHTML = `
                <img src="${card.img}">
                <h3>${card.name}</h3>
                <ul>
                    <li ${winningAttribute === "speed" ? 'class="highlight"' : ""}>Höchstgeschwindigkeit: ${card.speed}</li>
                    <li ${winningAttribute === "span" ? 'class="highlight"' : ""}>Spannweite: ${card.span}</li>
                    <li ${winningAttribute === "length" ? 'class="highlight"' : ""}>Länge: ${card.length}</li>
                    <li ${winningAttribute === "weight" ? 'class="highlight"' : ""}>Gewicht: ${card.weight}</li>
                    <li ${winningAttribute === "power" ? 'class="highlight"' : ""}>Leistung: ${card.power}</li>
                    <li ${winningAttribute === "ceiling" ? 'class="highlight"' : ""}>Dienstgipfelhöhe: ${card.ceiling}</li>
                    <li ${winningAttribute === "range" ? 'class="highlight"' : ""}>Reichweite: ${card.range}</li>
                </ul>
            `;
        }

        cpuDiv.appendChild(div);
    }
}

function updateStats() {
    const statsDiv = document.getElementById("player-stats");
    statsDiv.innerHTML = players
        .map(p => `${p.name}: ${p.deck.length} Karten`)
        .join(" | ");
}




nextRoundBtn.addEventListener("click", nextRound);
