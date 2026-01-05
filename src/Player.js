import Projectile from './Projectile.js';

export default class Player {
    constructor(game) {
        this.game = game;
        this.x = this.game.width / 2;
        this.y = this.game.height / 2;
        this.radius = 20;
        this.color = 'blue';
        this.angle = 0; // Radians
        this.shootTimer = 0;
        this.shootInterval = 500; // 0.5 seconds
    }

    update() {
        const input = this.game.input.inputVector;

        // Calculate target angle based on input
        // Calculate target angle based on input
        if (input.x !== 0 || input.y !== 0) {
            this.angle = Math.atan2(input.y, input.x);

            if (this.shootTimer > this.shootInterval) {
                this.shoot(input);
                this.shootTimer = 0;
            }
        }

        this.shootTimer += 16.6; // Approximate ms per frame (60fps)
    }

    draw(context) {
        context.save();
        context.translate(this.x, this.y);
        context.rotate(this.angle);

        // Draw Player Body (Blue Circle)
        context.beginPath();
        context.arc(0, 0, this.radius, 0, Math.PI * 2);
        context.fillStyle = this.color;
        context.fill();
        context.closePath();

        // Draw Direction Indicator (Line or Eye) to visualize rotation
        context.beginPath();
        context.moveTo(0, 0);
        context.lineTo(this.radius, 0); // Pointing to the right (0 radians)
        context.strokeStyle = 'white';
        context.lineWidth = 2;
        context.stroke();
        context.closePath();

        context.restore();
    }
    shoot(direction) {
        // Normalize direction vector if diagonal
        const length = Math.sqrt(direction.x * direction.x + direction.y * direction.y);
        const dx = direction.x / length;
        const dy = direction.y / length;

        this.game.projectiles.push(new Projectile(this.game, this.x, this.y, dx, dy));
    }
}
