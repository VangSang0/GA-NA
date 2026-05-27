import Player from './Player.js';
import Enemy from './Enemy.js';

class GameManager {

    constructor(ctx) {

        this.ctx = ctx;

        this.player = new Player();

        this.enemies = [];

        this.keysPressed = {};

        this.lastTime = 0;

        this.spawnEnemy = this.initPeriodicFunction(
            () => this.addEnemy(),
            10000
        );
    }

    setupInput() {

        window.addEventListener('keydown', (e) => {
            this.keysPressed[e.key] = true;
        });

        window.addEventListener('keyup', (e) => {
            this.keysPressed[e.key] = false;
        });
    }

    update(deltaTime) {

        this.player.update(
            this.keysPressed,
            this.ctx.canvas
        );

        this.enemies.forEach(enemy => {

            enemy.update(
                this.player.position,
                this.ctx.canvas
            );
        });

        this.spawnEnemy(deltaTime);
    }

    draw() {

        this.ctx.clearRect(
            0,
            0,
            this.ctx.canvas.width,
            this.ctx.canvas.height
        );

        this.player.draw(this.ctx);

        this.enemies.forEach(enemy => {
            enemy.draw(this.ctx);
        });
    }

    loop(timestamp = 0) {

        const deltaTime = timestamp - this.lastTime;

        this.lastTime = timestamp;

        this.update(deltaTime);

        this.draw();

        requestAnimationFrame(
            (time) => this.loop(time)
        );
    }

    start() {

        this.setupInput();

        // Spawn first enemy immediately
        this.addEnemy();

        this.loop();
    }

    addEnemy() {

        const enemy = new Enemy(this.ctx.canvas);

        this.enemies.push(enemy);
    }

    initPeriodicFunction(fn, runEvery) {

        let counter = 0;

        return function(deltaTime) {

            counter += deltaTime;

            while (counter >= runEvery) {

                fn();

                counter -= runEvery;
            }
        };
    }
}

export default GameManager;