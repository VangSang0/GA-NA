import Player from './Player.js';

class GameManager {
    constructor(ctx) {
        this.ctx = ctx;
        this.player = new Player();
        this.enemies = [];
        this.keysPressed = {};
    }
    setupInput() {
        window.addEventListener('keydown', (e) => {
            this.keysPressed[e.key] = true;
        });
        window.addEventListener('keyup', (e) => {
            this.keysPressed[e.key] = false;
        });
    }

    update(){
        this.player.update(this.keysPressed, this.ctx.canvas)
    }

    draw() {
        this.ctx.clearRect(0,0, this.ctx.canvas.width, this.ctx.canvas.height);
        this.player.draw(this.ctx)
    }

    loop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.loop());
    }

    start(){
        this.setupInput();
        this.loop();
    }


}

export default GameManager;


