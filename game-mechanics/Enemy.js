import Vector2 from "./Vector2.js";

class Enemy {

    constructor(canvas){
        this.radius = 10;
        this.position = this.spawnLocation(canvas);

        this.runSpeed = 1.25;
        this.color = 'red';
    }

    draw(ctx){

        ctx.beginPath();

        ctx.fillStyle = this.color;

        ctx.arc(
            this.position.x,
            this.position.y,
            this.radius,
            0,
            2 * Math.PI
        );

        ctx.fill();

        ctx.closePath();
    }

    update(playerPosition, canvas){

        const direction = new Vector2(
            playerPosition.x - this.position.x,
            playerPosition.y - this.position.y
        );

        direction
            .normalize()
            .scale(this.runSpeed);

        this.position.add(direction);

        // Keep enemy inside canvas
        this.position.clamp(
            this.radius,
            this.radius,
            canvas.width - this.radius,
            canvas.height - this.radius
        );
    }

    increaseRunSpeed(){
        this.runSpeed += 0.25;
    }

    spawnLocation(canvas){

        const randomX =
            Math.random() * (canvas.width - this.radius * 2)
            + this.radius;

        const randomY =
            Math.random() * (canvas.height - this.radius * 2)
            + this.radius;

        return new Vector2(randomX, randomY);
    }
}

export default Enemy;