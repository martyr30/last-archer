import Player from './Player.js';
import InputHandler from './InputHandler.js';
import Enemy from './Enemy.js';

export default class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.width = canvas.width;
        this.height = canvas.height;
        this.context = canvas.getContext('2d');

        this.input = new InputHandler();
        this.player = new Player(this);
        this.projectiles = [];
        this.enemies = [];
        this.enemyTimer = 0;
        this.enemyInterval = 1000;
        this.score = 0;
        this.gameOver = false;
        this.paused = false;
        this.lastTime = 0;
        this.togglePauseTimer = 0;
    }

    update() {
        if (this.input.keys.has('space') && this.togglePauseTimer > 200) {
            this.paused = !this.paused;
            this.togglePauseTimer = 0;
        }
        this.togglePauseTimer += 16.6;

        if (this.paused) return;

        if (this.gameOver) {
            if (this.input.keys.has('enter')) {
                console.log('Enter pressed in Game Over state');
                this.restart();
            }
            return;
        }

        this.player.update();
        this.projectiles.forEach(projectile => projectile.update());
        this.projectiles = this.projectiles.filter(projectile => !projectile.markedForDeletion);

        this.enemies.forEach(enemy => enemy.update());
        this.enemies = this.enemies.filter(enemy => !enemy.markedForDeletion);

        this.enemies.forEach(enemy => enemy.update());
        this.enemies = this.enemies.filter(enemy => !enemy.markedForDeletion);

        this.checkCollisions();

        if (this.enemyTimer > this.enemyInterval) {
            this.spawnEnemy();
            this.enemyTimer = 0;
        } else {
            this.enemyTimer += 16.6;
        }
    }

    draw() {
        this.context.clearRect(0, 0, this.width, this.height);
        this.player.draw(this.context);
        this.projectiles.forEach(projectile => projectile.draw(this.context));
        this.enemies.forEach(enemy => enemy.draw(this.context));
        this.drawUI();
    }

    loop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.loop());
    }

    spawnEnemy() {
        let x, y;
        const spawnSide = Math.floor(Math.random() * 4); // 0: Top, 1: Right, 2: Bottom, 3: Left

        switch (spawnSide) {
            case 0: // Top
                x = this.width / 2;
                y = -30;
                break;
            case 1: // Right
                x = this.width + 30;
                y = this.height / 2;
                break;
            case 2: // Bottom
                x = this.width / 2;
                y = this.height + 30;
                break;
            case 3: // Left
                x = -30;
                y = this.height / 2;
                break;
        }

        this.enemies.push(new Enemy(this, x, y));
    }

    checkCollisions() {
        // Projectiles vs Enemies
        this.projectiles.forEach(projectile => {
            this.enemies.forEach(enemy => {
                const distance = Math.hypot(projectile.x - enemy.x, projectile.y - enemy.y);
                if (distance < projectile.radius + enemy.radius) {
                    projectile.markedForDeletion = true;
                    enemy.markedForDeletion = true;
                    this.score++;
                }
            });
        });

        // Enemies vs Player
        this.enemies.forEach(enemy => {
            const distance = Math.hypot(enemy.x - this.player.x, enemy.y - this.player.y);
            if (distance < enemy.radius + this.player.radius) {
                this.gameOver = true;
            }
        });
    }

    drawUI() {
        this.context.fillStyle = 'white';
        this.context.font = '20px Arial';
        this.context.fillText('Score: ' + this.score, 20, 30);

        if (this.gameOver) {
            this.context.save();
            this.context.textAlign = 'center';
            this.context.fillStyle = 'rgba(0, 0, 0, 0.5)';
            this.context.fillRect(0, 0, this.width, this.height);

            this.context.fillStyle = 'white';
            this.context.font = '50px Arial';
            this.context.fillText('GAME OVER', this.width / 2, this.height / 2 - 20);
            this.context.font = '20px Arial';
            this.context.fillText('Press Enter to Restart', this.width / 2, this.height / 2 + 20);
            this.context.restore();
        }

        if (this.paused && !this.gameOver) {
            this.context.save();
            this.context.fillStyle = 'white';
            this.context.fillRect(this.width / 2 - 15, this.height / 2 - 30, 10, 60);
            this.context.fillRect(this.width / 2 + 5, this.height / 2 - 30, 10, 60);
            this.context.restore();
        }
    }

    restart() {
        this.score = 0;
        this.enemies = [];
        this.projectiles = [];
        this.gameOver = false;
        this.player.x = this.width / 2;
        this.player.y = this.height / 2;
        this.enemyTimer = 0;
    }

    start() {
        this.loop();
    }
}
