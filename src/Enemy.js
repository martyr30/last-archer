export default class Enemy {
    constructor(game, x, y) {
        this.game = game;
        this.x = x;
        this.y = y;
        this.radius = 20;
        this.color = 'red';
        this.speed = 2;
        this.markedForDeletion = false;
    }

    update() {
        const dx = (this.game.width / 2) - this.x;
        const dy = (this.game.height / 2) - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 0) {
            this.x += (dx / distance) * this.speed;
            this.y += (dy / distance) * this.speed;
        }

        // Check collision with center or simple removal if too close (game over logic later)
        if (distance < this.radius + 10) { // Assuming player radius is ~20
            // For now just mark for deletion or keep until game over implemented
            // this.markedForDeletion = true; 
        }
    }

    draw(context) {
        context.beginPath();
        context.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        context.fillStyle = this.color;
        context.fill();
        context.closePath();
    }
}
