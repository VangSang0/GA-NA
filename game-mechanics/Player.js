import Vector2 from "./Vector2.js";

class Player{

    constructor(){

        this.position = new Vector2(1000, 650);

        this.dimensions = {
            height : 30,
            width : 30
        };

        this.runSpeed = 2;

        this.isHit = false;

        this.color = 'darkblue';
    }

    draw(ctx) {

        ctx.fillStyle = this.color;

        ctx.fillRect(
            this.position.x,
            this.position.y,
            this.dimensions.width,
            this.dimensions.height
        );
    }

    update(keysPressed, canvas) {

        const movement = new Vector2(0, 0);

        if (keysPressed['w']) movement.y -= 1;
        if (keysPressed['s']) movement.y += 1;
        if (keysPressed['a']) movement.x -= 1;
        if (keysPressed['d']) movement.x += 1;

        movement
            .normalize()
            .scale(this.runSpeed);

        this.position.add(movement);

        this.position.clamp(
            0,
            0,
            canvas.width - this.dimensions.width,
            canvas.height - this.dimensions.height
        );
    }
}

export default Player;