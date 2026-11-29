// GLOBAL LENS
// Financial Intelligence Dashboard

// DONNEES FICTIVES DE DEMONSTRATION

const markets = [
    {
        asset: "S&P 500",
        price: 7100.50,
        change: -0.25,
        trend: "Bearish",
        decimals: 2
    },
    {
        asset: "Nasdaq 100",
        price: 26500.80,
        change: 2.61,
        trend: "Bullish",
        decimals: 2
    },
    {
        asset: "Dow Jones",
        price: 47500.20,
        change: 0.45,
        trend: "Bullish",
        decimals: 2
    },
    {
        asset: "VIX",
        price: 21.35,
        change: 4.12,
        trend: "Volatility rising",
        decimals: 2
    },
    {
        asset: "EUR/USD",
        price: 1.1542,
        change: -0.18,
        trend: "Euro weakening",
        decimals: 4
    }
];

// AFFICHAGE DES MARCHES

function displayMarkets() {

    const container = document.getElementById("market-grid");

    container.innerHTML = "";

    markets.forEach(market => {

        const color = market.change > 0
            ? "positive"
            : market.change < 0
            ? "negative"
            : "neutral";

        const sign = market.change > 0 ? "+" : "";

        const card = document.createElement("div");

        card.className = "market-card";

        card.innerHTML = `
            <h3>${market.asset}</h3>

            <div class="market-price">
                ${market.price.toLocaleString("fr-FR", {
                    minimumFractionDigits: market.decimals,
                    maximumFractionDigits: market.decimals
                })}
            </div>

            <p class="${color}">
                ${sign}${market.change}%
            </p>

            <p>Signal : ${market.trend}</p>

            <small>Données fictives</small>
        `;

        container.appendChild(card);

    });

}

// RAPPORT DE DEMONSTRATION

function displayReport() {

    document.getElementById("daily-report").textContent = `

GLOBALLENS — DAILY INTELLIGENCE BRIEFING

VERSION DE DEMONSTRATION

GlobalLens est une plateforme automatisée
d'intelligence économique et financière.

Notre système collecte des actualités internationales,
analyse les marchés financiers et génère des rapports
stratégiques grâce à l'intelligence artificielle.

INFRASTRUCTURE

• n8n — Workflow Automation
• Gemini — Artificial Intelligence
• FRED — Financial Data
• Supabase — Database
• GitHub — Web Development

Les rapports réels seront prochainement accessibles
depuis cette interface privée.

    `;

}

// INITIALISATION DU DASHBOARD

displayMarkets();
displayReport();

console.log("GlobalLens initialized successfully");
