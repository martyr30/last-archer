export default class InputHandler {
    constructor() {
        this.keys = new Set();

        window.addEventListener('keydown', e => {
            console.log('Key down:', e.key);
            if (['w', 'a', 's', 'd', 'W', 'A', 'S', 'D'].includes(e.key)) {
                this.keys.add(e.key.toLowerCase());
            } else if (e.key === 'Enter') {
                this.keys.add('enter');
            } else if (e.key === ' ') {
                this.keys.add('space');
            }
        });

        window.addEventListener('keyup', e => {
            if (['w', 'a', 's', 'd', 'W', 'A', 'S', 'D'].includes(e.key)) {
                this.keys.delete(e.key.toLowerCase());
            } else if (e.key === 'Enter') {
                this.keys.delete('enter');
            } else if (e.key === ' ') {
                this.keys.delete('space');
            }
        });
    }

    get inputVector() {
        let x = 0;
        let y = 0;

        if (this.keys.has('a')) x -= 1;
        if (this.keys.has('d')) x += 1;
        if (this.keys.has('w')) y -= 1;
        if (this.keys.has('s')) y += 1;

        return { x, y };
    }
}
