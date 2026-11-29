// GLOBALLENS — INTELLIGENCE PLATFORM

const SUPABASE_URL = "https://ewiovrriigltvmpkgpvkb.supabase.co";
const SUPABASE_KEY = "sb_publishable_SDmEIg9e9I4nKuJQaRestg_xcBqtD5g";

const db = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

// INTERFACE

const loginForm = document.getElementById("login-form");
const loginBtn = document.getElementById("login-btn");
const logoutBtn = document.getElementById("logout-btn");
const authStatus = document.getElementById("auth-status");

const marketGrid = document.getElementById("market-grid");
const dailyReport = document.getElementById("daily-report");

// DONNEES FICTIVES DE DEMONSTRATION

const demoMarkets = [
    {
        asset: "S&P 500",
        latest_price: 7100.50,
        daily_return_pct: -0.25
    },
    {
        asset: "Nasdaq 100",
        latest_price: 26500.80,
        daily_return_pct: 2.61
    },
    {
        asset: "Dow Jones",
        latest_price: 47500.20,
        daily_return_pct: 0.45
    },
    {
        asset: "VIX",
        latest_price: 21.35,
        daily_return_pct: 4.12
    },
    {
        asset: "EUR/USD",
        latest_price: 1.1542,
        daily_return_pct: -0.18
    }
];

// AFFICHAGE DES MARCHES

function displayMarkets(markets, demo = false) {

    marketGrid.replaceChildren();

    markets.forEach(market => {

        const card = document.createElement("div");
        card.className = "market-card";

        const title = document.createElement("h3");
        title.textContent = market.asset;

        const price = document.createElement("div");
        price.className = "market-price";

        const decimals = market.asset === "EUR/USD" ? 4 : 2;

        price.textContent =
            market.latest_price == null
            ? "N/A"
            : Number(market.latest_price).toLocaleString("fr-FR", {
                minimumFractionDigits: decimals,
                maximumFractionDigits: decimals
            });

        const change = document.createElement("p");
        const variation = market.daily_return_pct;

        change.className =
            variation > 0 ? "positive" :
            variation < 0 ? "negative" : "neutral";

        change.textContent =
            variation == null
            ? "Variation indisponible"
            : `${variation > 0 ? "+" : ""}${variation}%`;

        const trend = document.createElement("p");

        trend.textContent = market.short_term_trend
            ? "Signal MA50 : " + market.short_term_trend
            : "";

        const source = document.createElement("small");

        source.textContent = demo
            ? "Données fictives"
            : "Source : FRED — " + market.last_update;

        card.append(title, price, change, trend, source);
        marketGrid.appendChild(card);

    });

}

// MODE DEMONSTRATION

function showDemo() {

    displayMarkets(demoMarkets, true);

    dailyReport.textContent =
        "Bienvenue sur GlobalLens.\n\n" +
        "Plateforme automatisée d'intelligence économique, " +
        "financière et géopolitique.\n\n" +
        "Connectez-vous pour accéder aux rapports réels.";

}

// RECUPERATION DU DERNIER RAPPORT

async function loadLatestReport() {

    const { data, error } = await db
        .from("daily_reports")
        .select("*")
        .order("report_date", { ascending: false })
        .limit(1)
        .maybeSingle();

    if (error) {
        showDemo();
        dailyReport.textContent =
            "Impossible de charger le rapport : " + error.message;
        return;
    }

    if (!data) {
        showDemo();
        dailyReport.textContent =
            "Aucun rapport accessible pour ce compte.";
        return;
    }

    const markets = typeof data.market_data === "string"
        ? JSON.parse(data.market_data)
        : data.market_data;

    displayMarkets(markets);

    dailyReport.textContent = data.report_text;

    authStatus.textContent =
        "Espace privé — Dernier rapport : " +
        data.report_date;

}

// CONNEXION

loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    loginBtn.disabled = true;

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    authStatus.textContent = "Connexion en cours...";

    try {

        const { error } = await db.auth.signInWithPassword({
            email,
            password
        });

        if (error) {
            authStatus.textContent =
                "Erreur : " + error.message;
            return;
        }

        loginForm.reset();

    } catch (error) {

        authStatus.textContent = "Erreur de connexion.";

    } finally {

        loginBtn.disabled = false;

    }

});

// DECONNEXION

logoutBtn.addEventListener("click", async () => {

    const { error } = await db.auth.signOut();

    if (error) {
        authStatus.textContent = "Erreur de déconnexion.";
    }

});

// GESTION DE LA SESSION

db.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") {

        loginForm.hidden = true;
        logoutBtn.hidden = true;

        authStatus.textContent =
            "Réinitialisation du mot de passe";

        setTimeout(async () => {

            const newPassword = prompt(
                "Choisis ton nouveau mot de passe (12 caractères minimum)"
            );

            if (!newPassword || newPassword.length < 12) {
                authStatus.textContent =
                    "Réinitialisation annulée ou mot de passe trop court.";
                await db.auth.signOut();
                return;
            }

            const { error } = await db.auth.updateUser({
                password: newPassword
            });

            if (error) {
                authStatus.textContent =
                    "Erreur : " + error.message;
                return;
            }

            await db.auth.signOut();

            alert("Mot de passe modifié avec succès. Tu peux te reconnecter.");

        }, 0);

        return;
    }
    if (session) {

        loginForm.hidden = true;
        logoutBtn.hidden = false;

        authStatus.textContent = "Connecté à GlobalLens";

        setTimeout(() => {
            loadLatestReport().catch(() => {
                showDemo();
                authStatus.textContent =
                    "Erreur de lecture des données.";
            });
        }, 0);

    } else {

        loginForm.hidden = false;
        logoutBtn.hidden = true;

        authStatus.textContent = "Mode démonstration";

        showDemo();

    }

});

// INITIALISATION

showDemo();
loginBtn.disabled = false;
