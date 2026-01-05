import Game from './Game.js';

window.addEventListener('load', () => {
    const canvas = document.getElementById('gameCanvas');
    canvas.width = 800; // Fixed size for now, or window.innerWidth
    canvas.height = 600;

    const game = new Game(canvas);
    game.start();
});
