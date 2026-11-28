const boardGames = [
    {
        title: "Колонізатори (Catan)",
        players: "3–4 гравці",
        complexity: 2.5,
        rules: "Гравці збирають ресурси (дерево, цеглу, вівцю, зерно, руду), будують дороги, поселення та міста. Перемагає той, хто першим набере 10 переможних очок."
    },
    {
        title: "Квиток на потяг (Ticket to Ride)",
        players: "2–5 гравців",
        complexity: 2.0,
        rules: "Збирайте карти вагонів різних кольорів, щоб прокладати залізничні маршрути між містами та виконувати секретні квитки завдань."
    },
    {
        title: "Тераформування Марса",
        players: "1–5 гравців",
        complexity: 3.5,
        rules: "Очольте одну з корпорацій та змінюйте клімат Марса: підвищуйте температуру, рівень кисню та створюйте океани, розігруючи карти проєктів."
    },
    {
        title: "Дюна: Імперіум",
        players: "1–4 гравці",
        complexity: 4.0,
        rules: "Поєднання колодобудування та виставлення робітників. Боріться за контроль над планетою Арракіс, прянощами та політичний вплив."
    }
];

const gamesContainer = document.getElementById('games-container');
const searchInput = document.getElementById('search-input');
const complexityFilter = document.getElementById('complexity-filter');
const themeToggle = document.getElementById('theme-toggle');
const addGameForm = document.getElementById('add-game-form');

const burgerBtn = document.getElementById('burger-btn');
const mainNav = document.getElementById('main-nav');

burgerBtn.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    burgerBtn.setAttribute('aria-expanded', isOpen);
    burgerBtn.textContent = isOpen ? '✕' : '☰';
});

mainNav.addEventListener('click', (event) => {
    if (event.target.classList.contains('nav-link')) {
        mainNav.classList.remove('open');
        burgerBtn.setAttribute('aria-expanded', 'false');
        burgerBtn.textContent = '☰';
    }
});

function renderGames(gamesList) {
    gamesContainer.innerHTML = '';

    gamesList.forEach((game, index) => {
        const card = document.createElement('article');
        card.className = 'game-card';

        card.innerHTML = `
            <h3>${game.title}</h3>
            <div class="badges">
                <span class="badge">👥 ${game.players}</span>
                <span class="badge">⭐ Складність: ${game.complexity} / 5</span>
            </div>
            <button class="toggle-rules-btn" data-index="${index}">Показати правила</button>
            <p class="rules-text" id="rules-${index}">${game.rules}</p>
        `;

        gamesContainer.appendChild(card);
    });
}

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    themeToggle.textContent = isDark ? '☀️ Світла тема' : '🌙 Темна тема';
});

gamesContainer.addEventListener('click', (event) => {
    if (event.target.classList.contains('toggle-rules-btn')) {
        const index = event.target.getAttribute('data-index');
        const rulesParagraph = document.getElementById(`rules-${index}`);
        
        rulesParagraph.classList.toggle('visible');
        event.target.textContent = rulesParagraph.classList.contains('visible') 
            ? 'Сховати правила' 
            : 'Показати правила';
    }
});

function filterGames() {
    const searchText = searchInput.value.toLowerCase();
    const complexityValue = complexityFilter.value;

    const filtered = boardGames.filter(game => {
        const matchesName = game.title.toLowerCase().includes(searchText);
        let matchesComplexity = true;

        if (complexityValue === 'easy') matchesComplexity = game.complexity <= 2.5;
        else if (complexityValue === 'medium') matchesComplexity = game.complexity > 2.5 && game.complexity < 4;
        else if (complexityValue === 'hard') matchesComplexity = game.complexity >= 4;

        return matchesName && matchesComplexity;
    });

    renderGames(filtered);
}

searchInput.addEventListener('input', filterGames);
complexityFilter.addEventListener('change', filterGames);

addGameForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const newGame = {
        title: document.getElementById('game-title').value,
        players: document.getElementById('game-players').value,
        complexity: parseFloat(document.getElementById('game-complexity').value),
        rules: document.getElementById('game-rules').value
    };

    boardGames.push(newGame);
    filterGames();
    addGameForm.reset();
});

renderGames(boardGames);
