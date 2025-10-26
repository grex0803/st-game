// Игровые константы
const TILE_SIZE = 32;
const MAP_WIDTH = 40;
const MAP_HEIGHT = 30;
const PLAYER_SPEED = 3;
const DEMOGORGON_SPEED = 2;
const DEMOGORGON_VISION_RANGE = 180;
const DEMOGORGON_HEARING_RANGE = 220;
const HIDING_SPOT_RADIUS = 25;

// ОЧЕНЬ БОЛЬШОЙ И ЗАПУТАННЫЙ ЛАБИРИНТ 40x30 С МНОЖЕСТВОМ ТУПИКОВ
const MAZE = [
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1],
    [1,0,1,1,1,1,1,0,1,0,1,1,1,0,1,0,1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,0,1,0,1,1,1,1,0,1],
    [1,0,1,0,0,0,1,0,1,0,0,0,1,0,1,0,0,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,1],
    [1,0,1,0,1,0,1,0,1,1,1,0,1,0,1,1,1,0,1,0,1,1,1,1,1,0,1,0,1,1,1,1,1,0,1,0,1,1,1,1],
    [1,0,0,0,1,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1],
    [1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,0,1],
    [1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],
    [1,0,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
    [1,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,1,0,1,1,1,1,1,0,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,0,1],
    [1,0,1,0,0,0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,1,0,1],
    [1,0,1,1,1,1,1,1,1,1,1,0,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,1,0,1,1,0,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,1,0,0,1,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,0,1,1,0,1],
    [1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,1,0,0,1],
    [1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,1,1,0,1,1],
    [1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],
    [1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,0,1],
    [1,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1],
    [1,0,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,1],
    [1,0,1,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,1],
    [1,0,1,0,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,1,0,1],
    [1,0,1,0,1,0,1,0,1,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,1,0,1],
    [1,0,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,1,0,1,0,1],
    [1,0,1,0,1,0,1,0,1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,1,0,1,0,1],
    [1,0,1,0,1,0,1,0,1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,0,1],
    [1,0,1,0,1,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1,0,1,0,0,0,1],
    [1,0,1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,1,1,1,1,1],
    [1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],
    [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
];

// Состояние игры
let gameState = {
    screen: 'start',
    player: { 
        x: TILE_SIZE + 8, 
        y: TILE_SIZE + 8, 
        moving: false, 
        direction: 'down',
        radius: 8,
        hidden: false,
        visible: true
    },
    demogorgon: { 
        x: (MAP_WIDTH - 2) * TILE_SIZE, 
        y: (MAP_HEIGHT - 2) * TILE_SIZE, 
        patrolPoints: [
            {x: (MAP_WIDTH - 2) * TILE_SIZE, y: (MAP_HEIGHT - 2) * TILE_SIZE},
            {x: 35 * TILE_SIZE, y: 5 * TILE_SIZE},
            {x: 5 * TILE_SIZE, y: 5 * TILE_SIZE},
            {x: 5 * TILE_SIZE, y: 25 * TILE_SIZE},
            {x: 20 * TILE_SIZE, y: 15 * TILE_SIZE},
            {x: 30 * TILE_SIZE, y: 10 * TILE_SIZE},
            {x: 15 * TILE_SIZE, y: 28 * TILE_SIZE},
            {x: 8 * TILE_SIZE, y: 18 * TILE_SIZE},
            {x: 25 * TILE_SIZE, y: 22 * TILE_SIZE},
            {x: 32 * TILE_SIZE, y: 18 * TILE_SIZE}
        ],
        currentPatrolIndex: 0,
        state: 'patrol',
        lastKnownPlayerPosition: null,
        radius: 12,
        detectionAnimation: 0,
        chaseStartTime: 0
    },
    lives: 3,
    portal: { 
        x: (MAP_WIDTH - 2) * TILE_SIZE, 
        y: (MAP_HEIGHT - 2) * TILE_SIZE, 
        active: true 
    },
    hidingSpots: [
        {x: 2 * TILE_SIZE, y: 2 * TILE_SIZE},
        {x: 8 * TILE_SIZE, y: 5 * TILE_SIZE},
        {x: 12 * TILE_SIZE, y: 8 * TILE_SIZE},
        {x: 18 * TILE_SIZE, y: 3 * TILE_SIZE},
        {x: 22 * TILE_SIZE, y: 12 * TILE_SIZE},
        {x: 28 * TILE_SIZE, y: 5 * TILE_SIZE},
        {x: 35 * TILE_SIZE, y: 8 * TILE_SIZE},
        {x: 5 * TILE_SIZE, y: 15 * TILE_SIZE},
        {x: 15 * TILE_SIZE, y: 18 * TILE_SIZE},
        {x: 25 * TILE_SIZE, y: 22 * TILE_SIZE},
        {x: 32 * TILE_SIZE, y: 25 * TILE_SIZE},
        {x: 8 * TILE_SIZE, y: 25 * TILE_SIZE},
        {x: 18 * TILE_SIZE, y: 28 * TILE_SIZE},
        {x: 28 * TILE_SIZE, y: 18 * TILE_SIZE}
    ],
    maze: MAZE,
    activeKeys: new Set(),
    cutscenePlayed: false,
    camera: { x: 0, y: 0 },
    gameRunning: true
};

// Катсцена
const cutsceneScript = [
    { character: 'will', text: 'Я... Я выбрался! Мама! Ребята!' },
    { character: 'friends', text: 'Уилл! Ты жив! Мы не могли тебя найти!' },
    { character: 'joyce', text: 'Мой мальчик! Я знала, что ты вернешься!' },
    { character: 'demogorgon', text: '*ГРОМКИЙ РЕВ ИЗ ПОРТАЛА*' },
    { character: 'friends', text: 'О нет! Он следует за тобой!' },
    { character: 'eleven', text: 'Я разберусь с этим. Стой за мной.' },
    { character: 'demogorgon', text: '*ДЕМОГОРГОН ВЫПРЫГИВАЕТ ИЗ ПОРТАЛА*' },
    { character: 'eleven', text: 'Уходи... Обратно... В ИЗНАНКУ!' },
    { character: 'demogorgon', text: '*СИЛЬНАЯ АТАКА*' },
    { character: 'eleven', text: 'НЕТ! ХВАТИТ!' },
    { character: 'final', text: 'Одиннадцать использует все свои силы и ЗАКРЫВАЕТ портал навсегда!' }
];

// Получение элементов DOM
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
const startScreen = document.getElementById('start-screen');
const gameOverScreen = document.getElementById('game-over-screen');
const winScreen = document.getElementById('win-screen');
const finalCutscene = document.getElementById('final-cutscene');
const cutsceneText = document.getElementById('cutscene-text');
const skipCutsceneBtn = document.getElementById('skip-cutscene');
const startButton = document.getElementById('start-button');
const restartButton = document.getElementById('restart-button');
const playAgainButton = document.getElementById('play-again-button');
const livesElements = [
    document.getElementById('life-1'),
    document.getElementById('life-2'),
    document.getElementById('life-3')
];
const distanceMeter = document.getElementById('distance-meter');
const flashlightEffect = document.getElementById('flashlight-effect');

// Поддержка раскладок
const keyMap = {
    'w': 'up', 'a': 'left', 's': 'down', 'd': 'right',
    'ц': 'up', 'ф': 'left', 'ы': 'down', 'в': 'right',
    'W': 'up', 'A': 'left', 'S': 'down', 'D': 'right',
    'Ц': 'up', 'Ф': 'left', 'Ы': 'down', 'В': 'right'
};

// Создание пиксельных спрайтов для катсцены
function createCutsceneSprites() {
    createPixelSprite('will-cutscene', [
        '  yyyyyy  ',
        ' yyyyyyyy ',
        'yybbbbbyyy',
        'yybrrbbyyy', 
        'yybrrbbyyy',
        'yybbbbbyyy',
        'yyygggyyyy',
        ' yyyyyyyy ',
        '  yyyyyy  '
    ], {
        'y': '#FFD700', 'b': '#8B4513', 'r': '#8B0000', 'g': '#191970'
    });

    createPixelSprite('demogorgon-cutscene', [
        '   gggg   ',
        ' gggggggg ',
        'gggrrrgggg',
        'ggrwwrgggg',
        'ggrwwrgggg',
        'gggrrrgggg',
        ' gggggggg ',
        '  gggggg  ',
        '   gggg   '
    ], {
        'g': '#696969', 'r': '#8B0000', 'w': '#FFFFFF'
    });

    createPixelSprite('eleven-cutscene', [
        '   pppp   ',
        ' pppppppp ',
        'ppbbbbpppp',
        'ppbwwbpppp',
        'ppbwwbpppp',
        'ppbbbbpppp',
        ' pppppppp ',
        '  pppppp  ',
        '   pppp   '
    ], {
        'p': '#FF69B4', 'b': '#8B7355', 'w': '#FFFFFF'
    });

    createPixelSprite('joyce-cutscene', [
        '   rrrr   ',
        ' rrrrrrrr ',
        'rrbbbbbrrr',
        'rrbwwbbrrr',
        'rrbwwbbrrr',
        'rrbbbbbrrr',
        ' rrrrrrrr ',
        '  rrrrrr  ',
        '   rrrr   '
    ], {
        'r': '#A52A2A', 'b': '#191970', 'w': '#FFFFFF'
    });

    createPixelSprite('mike-cutscene', [
        '   bbbb   ',
        ' bbbbbbbb ',
        'bbssssbbbb',
        'bbswwsbbbb',
        'bbswwsbbbb',
        'bbssssbbbb',
        ' bbbbbbbb ',
        '  bbbbbb  ',
        '   bbbb   '
    ], {
        'b': '#000080', 's': '#8B4513', 'w': '#FFFFFF'
    });

    createPixelSprite('lucas-cutscene', [
        '   rrrr   ',
        ' rrrrrrrr ',
        'rrbbbbbrrr',
        'rrbwwbbrrr',
        'rrbwwbbrrr',
        'rrbbbbbrrr',
        ' rrrrrrrr ',
        '  rrrrrr  ',
        '   rrrr   '
    ], {
        'r': '#8B0000', 'b': '#2F4F4F', 'w': '#FFFFFF'
    });

    createPixelSprite('dustin-cutscene', [
        '   yyyy   ',
        ' yyyyyyyy ',
        'yykkkkyyyy',
        'yykwwkyyyy',
        'yykwwkyyyy',
        'yykkkkyyyy',
        ' yyyyyyyy ',
        '  yyyyyy  ',
        '   yyyy   '
    ], {
        'y': '#FFD700', 'k': '#000000', 'w': '#FFFFFF'
    });
}

function createPixelSprite(elementId, pixelArt, colors) {
    const element = document.getElementById(elementId);
    const spriteCanvas = document.createElement('canvas');
    spriteCanvas.width = 48;
    spriteCanvas.height = 72;
    const spriteCtx = spriteCanvas.getContext('2d');
    
    const cellSize = 5;
    const startX = (spriteCanvas.width - (pixelArt[0].length * cellSize)) / 2;
    const startY = (spriteCanvas.height - (pixelArt.length * cellSize)) / 2;
    
    for (let y = 0; y < pixelArt.length; y++) {
        for (let x = 0; x < pixelArt[y].length; x++) {
            const pixel = pixelArt[y][x];
            if (pixel !== ' ' && colors[pixel]) {
                spriteCtx.fillStyle = colors[pixel];
                spriteCtx.fillRect(
                    startX + x * cellSize,
                    startY + y * cellSize,
                    cellSize,
                    cellSize
                );
            }
        }
    }
    
    element.style.backgroundImage = `url(${spriteCanvas.toDataURL()})`;
    element.style.backgroundSize = 'contain';
    element.style.backgroundRepeat = 'no-repeat';
    element.style.backgroundPosition = 'center';
}

// Настройка управления
function setupControls() {
    document.addEventListener('keydown', (e) => {
        if (gameState.screen !== 'playing') return;
        
        const key = e.key;
        if (keyMap[key]) {
            e.preventDefault();
            gameState.activeKeys.add(keyMap[key]);
        }
        
        if (key === 'Escape') {
            e.preventDefault();
            restartGame();
        }
    });

    document.addEventListener('keyup', (e) => {
        if (gameState.screen !== 'playing') return;
        
        const key = e.key;
        if (keyMap[key]) {
            gameState.activeKeys.delete(keyMap[key]);
        }
    });
}

// Настройка обработчиков событий
startButton.addEventListener('click', startGame);
restartButton.addEventListener('click', restartGame);
playAgainButton.addEventListener('click', restartGame);
skipCutsceneBtn.addEventListener('click', skipCutscene);

// Функции игры
function startGame() {
    console.log('🚀 Игра начинается!');
    gameState.screen = 'playing';
    gameState.gameRunning = true;
    gameState.player.visible = true;
    startScreen.style.display = 'none';
    createCutsceneSprites();
    setupControls();
    
    updateCamera();
    gameLoop();
}

function restartGame() {
    console.log('🔄 Перезапуск игры!');
    gameState = {
        ...gameState,
        screen: 'playing',
        player: { 
            x: TILE_SIZE + 8, 
            y: TILE_SIZE + 8, 
            moving: false, 
            direction: 'down',
            radius: 8,
            hidden: false,
            visible: true
        },
        demogorgon: { 
            x: (MAP_WIDTH - 2) * TILE_SIZE, 
            y: (MAP_HEIGHT - 2) * TILE_SIZE, 
            patrolPoints: [
                {x: (MAP_WIDTH - 2) * TILE_SIZE, y: (MAP_HEIGHT - 2) * TILE_SIZE},
                {x: 35 * TILE_SIZE, y: 5 * TILE_SIZE},
                {x: 5 * TILE_SIZE, y: 5 * TILE_SIZE},
                {x: 5 * TILE_SIZE, y: 25 * TILE_SIZE},
                {x: 20 * TILE_SIZE, y: 15 * TILE_SIZE},
                {x: 30 * TILE_SIZE, y: 10 * TILE_SIZE},
                {x: 15 * TILE_SIZE, y: 28 * TILE_SIZE},
                {x: 8 * TILE_SIZE, y: 18 * TILE_SIZE},
                {x: 25 * TILE_SIZE, y: 22 * TILE_SIZE},
                {x: 32 * TILE_SIZE, y: 18 * TILE_SIZE}
            ],
            currentPatrolIndex: 0,
            state: 'patrol',
            lastKnownPlayerPosition: null,
            radius: 12,
            detectionAnimation: 0,
            chaseStartTime: 0
        },
        lives: 3,
        portal: { x: (MAP_WIDTH - 2) * TILE_SIZE, y: (MAP_HEIGHT - 2) * TILE_SIZE, active: true },
        activeKeys: new Set(),
        cutscenePlayed: false,
        camera: { x: 0, y: 0 },
        gameRunning: true
    };
    
    updateLivesDisplay();
    gameOverScreen.style.display = 'none';
    winScreen.style.display = 'none';
    finalCutscene.style.display = 'none';
    
    updateCamera();
    gameLoop();
}

function gameOver() {
    console.log('💀 Игра окончена!');
    gameState.screen = 'gameOver';
    gameState.gameRunning = false;
    gameOverScreen.style.display = 'flex';
}

function winGame() {
    console.log('🎉 Победа!');
    gameState.screen = 'win';
    gameState.gameRunning = false;
    winScreen.style.display = 'flex';
}

function startFinalCutscene() {
    if (gameState.cutscenePlayed) {
        winGame();
        return;
    }
    
    gameState.screen = 'cutscene';
    gameState.gameRunning = false;
    gameState.cutscenePlayed = true;
    winScreen.style.display = 'none';
    finalCutscene.style.display = 'flex';
    playCutscene(0);
}

function playCutscene(step) {
    if (step >= cutsceneScript.length) {
        endCutscene();
        return;
    }

    const scene = cutsceneScript[step];
    cutsceneText.textContent = scene.text;
    
    document.querySelectorAll('.character-group').forEach(group => {
        group.classList.remove('active');
    });
    
    if (scene.character !== 'final') {
        const characterGroup = document.getElementById(scene.character + '-group');
        if (characterGroup) characterGroup.classList.add('active');
    } else {
        document.querySelectorAll('.character-group').forEach(group => {
            group.classList.add('active');
        });
    }
    
    const eleven = document.getElementById('eleven-cutscene');
    const demogorgon = document.getElementById('demogorgon-cutscene');
    
    if (eleven && scene.character === 'eleven') {
        eleven.classList.add('eleven-power');
    } else if (eleven) {
        eleven.classList.remove('eleven-power');
    }
    
    if (demogorgon && scene.text.includes('ЗАКРЫВАЕТ')) {
        demogorgon.classList.add('demogorgon-hurt');
        setTimeout(() => {
            if (demogorgon) demogorgon.style.opacity = '0';
        }, 1000);
    }

    setTimeout(() => playCutscene(step + 1), 3000);
}

function skipCutscene() { 
    endCutscene(); 
}

function endCutscene() { 
    finalCutscene.style.display = 'none'; 
    winGame(); 
}

function updateLivesDisplay() {
    for (let i = 0; i < 3; i++) {
        if (i < gameState.lives) livesElements[i].classList.remove('lost');
        else livesElements[i].classList.add('lost');
    }
}

// Обновление камеры
function updateCamera() {
    if (!gameState.player) return;
    
    gameState.camera.x = gameState.player.x - canvas.width / 2;
    gameState.camera.y = gameState.player.y - canvas.height / 2;
    
    const maxX = MAP_WIDTH * TILE_SIZE - canvas.width;
    const maxY = MAP_HEIGHT * TILE_SIZE - canvas.height;
    
    gameState.camera.x = Math.max(0, Math.min(gameState.camera.x, maxX));
    gameState.camera.y = Math.max(0, Math.min(gameState.camera.y, maxY));
}

// Система коллизий
function isCollidingWithWall(x, y, radius) {
    const corners = [
        {x: x - radius, y: y - radius},
        {x: x + radius, y: y - radius},
        {x: x - radius, y: y + radius},
        {x: x + radius, y: y + radius}
    ];
    
    for (const corner of corners) {
        const tileX = Math.floor(corner.x / TILE_SIZE);
        const tileY = Math.floor(corner.y / TILE_SIZE);
        
        if (tileX < 0 || tileX >= MAP_WIDTH || tileY < 0 || tileY >= MAP_HEIGHT) {
            return true;
        }
        
        if (gameState.maze[tileY] && gameState.maze[tileY][tileX] === 1) {
            return true;
        }
    }
    
    return false;
}

function updatePlayer() {
    if (gameState.screen !== 'playing') return;
    
    if (!gameState.player) {
        console.error('❌ Игрок не найден! Создаем заново...');
        gameState.player = {
            x: TILE_SIZE + 8, y: TILE_SIZE + 8, moving: false, direction: 'down',
            radius: 8, hidden: false, visible: true
        };
        return;
    }
    
    // Проверка укрытия
    let playerInHidingSpot = false;
    for (const spot of gameState.hidingSpots) {
        const spotDx = gameState.player.x - spot.x;
        const spotDy = gameState.player.y - spot.y;
        if (Math.sqrt(spotDx * spotDx + spotDy * spotDy) < HIDING_SPOT_RADIUS) {
            playerInHidingSpot = true;
            break;
        }
    }
    gameState.player.hidden = playerInHidingSpot;
    
    let moved = false;
    let newX = gameState.player.x;
    let newY = gameState.player.y;

    if (gameState.activeKeys.has('up')) { 
        newY -= PLAYER_SPEED; 
        gameState.player.direction = 'up';
        moved = true; 
    }
    if (gameState.activeKeys.has('down')) { 
        newY += PLAYER_SPEED; 
        gameState.player.direction = 'down';
        moved = true; 
    }
    if (gameState.activeKeys.has('left')) { 
        newX -= PLAYER_SPEED; 
        gameState.player.direction = 'left';
        moved = true; 
    }
    if (gameState.activeKeys.has('right')) { 
        newX += PLAYER_SPEED; 
        gameState.player.direction = 'right';
        moved = true; 
    }

    gameState.player.moving = moved;
    
    if (moved) {
        let canMoveX = !isCollidingWithWall(newX, gameState.player.y, gameState.player.radius);
        let canMoveY = !isCollidingWithWall(gameState.player.x, newY, gameState.player.radius);
        
        if (canMoveX) {
            gameState.player.x = newX;
        }
        if (canMoveY) {
            gameState.player.y = newY;
        }
    }
    
    updateCamera();
    
    const dx = gameState.player.x - gameState.portal.x;
    const dy = gameState.player.y - gameState.portal.y;
    const distance = Math.sqrt(dx * dx + dy * dy);
    
    if (distance < TILE_SIZE && gameState.portal.active) {
        gameState.portal.active = false;
        startFinalCutscene();
    }
}

// УЛУЧШЕННЫЙ ДЕМОГОРГОН С БОЛЬШОЙ ЗОНОЙ
function updateDemogorgon() {
    if (gameState.screen !== 'playing') return;
    
    const dx = gameState.demogorgon.x - gameState.player.x;
    const dy = gameState.demogorgon.y - gameState.player.y;
    const distanceToPlayer = Math.sqrt(dx * dx + dy * dy);
    
    distanceMeter.textContent = `Демогоргон: ${Math.floor(distanceToPlayer)}`;
    
    // Обновление анимации обнаружения
    if (gameState.demogorgon.detectionAnimation > 0) {
        gameState.demogorgon.detectionAnimation--;
    }
    
    // Логика состояний
    if (gameState.demogorgon.state === 'patrol') {
        const target = gameState.demogorgon.patrolPoints[gameState.demogorgon.currentPatrolIndex];
        const targetDx = target.x - gameState.demogorgon.x;
        const targetDy = target.y - gameState.demogorgon.y;
        const distanceToTarget = Math.sqrt(targetDx * targetDx + targetDy * targetDy);
        
        if (distanceToTarget < 8) {
            gameState.demogorgon.currentPatrolIndex = 
                (gameState.demogorgon.currentPatrolIndex + 1) % gameState.demogorgon.patrolPoints.length;
        } else {
            const angle = Math.atan2(targetDy, targetDx);
            gameState.demogorgon.x += Math.cos(angle) * DEMOGORGON_SPEED * 0.7;
            gameState.demogorgon.y += Math.sin(angle) * DEMOGORGON_SPEED * 0.7;
        }
        
        // БОЛЬШАЯ ЗОНА ОБНАРУЖЕНИЯ
        const canSeePlayer = distanceToPlayer < DEMOGORGON_VISION_RANGE && !gameState.player.hidden;
        const canHearPlayer = distanceToPlayer < DEMOGORGON_HEARING_RANGE && gameState.player.moving && !gameState.player.hidden;
        
        if (canSeePlayer || canHearPlayer) {
            gameState.demogorgon.state = 'detected';
            gameState.demogorgon.detectionAnimation = 30;
            gameState.demogorgon.lastKnownPlayerPosition = {
                x: gameState.player.x,
                y: gameState.player.y
            };
        }
        
    } else if (gameState.demogorgon.state === 'detected') {
        if (gameState.demogorgon.detectionAnimation <= 0) {
            gameState.demogorgon.state = 'chase';
            gameState.demogorgon.chaseStartTime = Date.now();
        }
        
    } else if (gameState.demogorgon.state === 'chase') {
        let targetX, targetY;
        
        // АГРЕССИВНОЕ ПРЕСЛЕДОВАНИЕ
        if (distanceToPlayer < DEMOGORGON_VISION_RANGE * 1.5 && !gameState.player.hidden) {
            targetX = gameState.player.x;
            targetY = gameState.player.y;
            gameState.demogorgon.lastKnownPlayerPosition = {x: targetX, y: targetY};
        } else if (gameState.demogorgon.lastKnownPlayerPosition) {
            targetX = gameState.demogorgon.lastKnownPlayerPosition.x;
            targetY = gameState.demogorgon.lastKnownPlayerPosition.y;
            
            const lastKnownDx = targetX - gameState.demogorgon.x;
            const lastKnownDy = targetY - gameState.demogorgon.y;
            const distanceToLastKnown = Math.sqrt(lastKnownDx * lastKnownDx + lastKnownDy * lastKnownDy);
            
            if (distanceToLastKnown < 15) {
                gameState.demogorgon.state = 'patrol';
                gameState.demogorgon.lastKnownPlayerPosition = null;
            }
        } else {
            gameState.demogorgon.state = 'patrol';
        }
        
        if (gameState.demogorgon.state === 'chase') {
            const angle = Math.atan2(targetY - gameState.demogorgon.y, targetX - gameState.demogorgon.x);
            // БЫСТРЕЕ ПРИ ПРЕСЛЕДОВАНИИ
            gameState.demogorgon.x += Math.cos(angle) * DEMOGORGON_SPEED * 1.5;
            gameState.demogorgon.y += Math.sin(angle) * DEMOGORGON_SPEED * 1.5;
        }
    }
    
    // Проверка столкновения с игроком
    if (distanceToPlayer < 20 && !gameState.player.hidden) {
        handlePlayerDeath();
    }
}

function handlePlayerDeath() {
    console.log('💥 Игрок умер! Осталось жизней:', gameState.lives - 1);
    gameState.lives--;
    updateLivesDisplay();
    
    if (gameState.lives <= 0) {
        setTimeout(() => gameOver(), 500);
    } else {
        // Респавн игрока
        gameState.player.x = TILE_SIZE + 8;
        gameState.player.y = TILE_SIZE + 8;
        gameState.player.visible = true;
        gameState.demogorgon.state = 'patrol';
        gameState.demogorgon.lastKnownPlayerPosition = null;
        gameState.demogorgon.x = (MAP_WIDTH - 2) * TILE_SIZE;
        gameState.demogorgon.y = (MAP_HEIGHT - 2) * TILE_SIZE;
    }
}

// ОТРИСОВКА С БОЛЬШИМИ ЗОНАМИ ДЕМОГОРГОНА
function render() {
    // Очистка canvas
    ctx.fillStyle = '#0a0a12';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    const camera = gameState.camera;
    
    // Отрисовка лабиринта
    for (let y = 0; y < MAP_HEIGHT; y++) {
        for (let x = 0; x < MAP_WIDTH; x++) {
            const tileX = x * TILE_SIZE - camera.x;
            const tileY = y * TILE_SIZE - camera.y;
            
            if (tileX < -TILE_SIZE || tileX > canvas.width + TILE_SIZE || 
                tileY < -TILE_SIZE || tileY > canvas.height + TILE_SIZE) {
                continue;
            }
            
            if (gameState.maze[y][x] === 1) {
                ctx.fillStyle = '#2a1a2a';
                ctx.fillRect(tileX, tileY, TILE_SIZE, TILE_SIZE);
                
                ctx.fillStyle = '#3a2a3a';
                ctx.fillRect(tileX + 4, tileY + 4, TILE_SIZE - 8, TILE_SIZE - 8);
                
                ctx.strokeStyle = '#4a0a2a';
                ctx.lineWidth = 2;
                ctx.strokeRect(tileX, tileY, TILE_SIZE, TILE_SIZE);
            } else {
                ctx.fillStyle = '#1a1a2a';
                ctx.fillRect(tileX, tileY, TILE_SIZE, TILE_SIZE);
            }
        }
    }
    
    // Укрытия
    ctx.fillStyle = 'rgba(0, 100, 200, 0.3)';
    for (const spot of gameState.hidingSpots) {
        const spotX = spot.x - camera.x;
        const spotY = spot.y - camera.y;
        
        ctx.beginPath();
        ctx.arc(spotX, spotY, HIDING_SPOT_RADIUS, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = '#0088ff';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.arc(spotX, spotY, HIDING_SPOT_RADIUS, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
    }
    
    // БОЛЬШИЕ ЗОНЫ ДЕМОГОРГОНА
    const demoX = gameState.demogorgon.x - camera.x;
    const demoY = gameState.demogorgon.y - camera.y;
    
    // Зона слуха (синяя) - ОЧЕНЬ БОЛЬШАЯ
    ctx.strokeStyle = '#0088ff';
    ctx.lineWidth = 1;
    ctx.setLineDash([1, 2]);
    ctx.beginPath();
    ctx.arc(demoX, demoY, DEMOGORGON_HEARING_RANGE, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    
    // Зона зрения (желтая/красная) - БОЛЬШАЯ
    if (gameState.demogorgon.state === 'chase' || gameState.demogorgon.state === 'detected') {
        ctx.strokeStyle = '#ff0000';
        ctx.lineWidth = 2;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.arc(demoX, demoY, DEMOGORGON_VISION_RANGE, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
    } else {
        ctx.strokeStyle = '#ffff00';
        ctx.lineWidth = 1;
        ctx.setLineDash([2, 2]);
        ctx.beginPath();
        ctx.arc(demoX, demoY, DEMOGORGON_VISION_RANGE, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
    }
    
    // Портал
    if (gameState.portal.active) {
        const portalX = gameState.portal.x - camera.x;
        const portalY = gameState.portal.y - camera.y;
        
        const pulse = Math.sin(Date.now() / 200) * 4 + 8;
        
        ctx.fillStyle = '#4a0aff';
        ctx.beginPath();
        ctx.arc(portalX, portalY, 8 + pulse, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#8a2be2';
        ctx.beginPath();
        ctx.arc(portalX, portalY, 6, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Демогоргон
    ctx.fillStyle = '#696969';
    ctx.fillRect(demoX - 10, demoY - 10, 20, 20);
    
    ctx.fillStyle = '#8B0000';
    ctx.fillRect(demoX - 6, demoY + 4, 12, 4);
    
    ctx.fillStyle = '#FFFFFF';
    for (let i = 0; i < 4; i++) {
        ctx.fillRect(demoX - 5 + i * 3, demoY + 4, 2, 2);
    }
    
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(demoX - 3, demoY - 3, 2, 2);
    ctx.fillRect(demoX + 1, demoY - 3, 2, 2);
    
    ctx.fillStyle = '#000000';
    ctx.fillRect(demoX - 2, demoY - 2, 1, 1);
    ctx.fillRect(demoX + 2, demoY - 2, 1, 1);
    
    // Уилл
    if (gameState.player && gameState.player.visible) {
        const playerX = gameState.player.x - camera.x;
        const playerY = gameState.player.y - camera.y;
        
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(playerX - 6, playerY - 6, 12, 12);
        
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(playerX - 6, playerY - 8, 12, 3);
        
        ctx.fillStyle = '#F5DEB3';
        ctx.fillRect(playerX - 4, playerY - 5, 8, 6);
        
        ctx.fillStyle = '#000000';
        ctx.fillRect(playerX - 2, playerY - 3, 1, 1);
        ctx.fillRect(playerX + 1, playerY - 3, 1, 1);
        
        ctx.fillStyle = '#8B0000';
        ctx.fillRect(playerX - 1, playerY, 2, 1);
        
        ctx.fillStyle = '#191970';
        ctx.fillRect(playerX - 6, playerY + 2, 12, 4);
        
        if (gameState.player.hidden) {
            ctx.globalAlpha = 0.3;
            ctx.fillStyle = '#0088ff';
            ctx.beginPath();
            ctx.arc(playerX, playerY, 12, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1.0;
        }
    }
    
    updateFlashlightPosition();
}

function updateFlashlightPosition() {
    if (!gameState.player) return;
    
    const playerX = gameState.player.x - gameState.camera.x;
    const playerY = gameState.player.y - gameState.camera.y;
    
    flashlightEffect.style.background = `radial-gradient(
        circle at ${playerX}px ${playerY}px,
        transparent 80px,
        rgba(0, 0, 0, 0.95) 200px
    )`;
}

function gameLoop() {
    if (gameState.screen !== 'playing') return;
    
    try {
        updatePlayer();
        updateDemogorgon();
        render();
        requestAnimationFrame(gameLoop);
    } catch (error) {
        console.error('💥 Ошибка в игровом цикле:', error);
        setTimeout(() => restartGame(), 1000);
    }
}

// Инициализация
updateLivesDisplay();
console.log('🎮 Stranger Things: The Upside Down - Игра загружена!');
console.log('🚀 Управление: WASD для движения');
console.log('👻 Скрывайтесь в синих зонах от Демогоргона!');
console.log('⚠️ Внимание: Демогоргон теперь с БОЛЬШОЙ зоной обнаружения!');
console.log('🎯 Цель: Достигнуть мерцающего портала в правом нижнем углу!');
console.log('🔄 ESC - перезапуск игры');