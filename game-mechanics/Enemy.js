import Vector2 from "./Vector2";

class Enemy {
    constructor(position){
        if (typeof position != Vector2){
            throw new TypeError(
                'Enemy Position must be a type Vector2'
            );
        }
        this.position = position;
        this.runSpeed = 1.25;
        this.color = 'red';
    }
    draw(ctx){
        // draw circle here
        ctx.strokeStyle = this.color;
        ctx.arc(this.position.x, this.position.y, 50, 0, 2*Math.PI, false);

    }

    update(playerPosition, canvas){


    }

    increaseRunSpeed(){
        this.runSpeed += 0.25;
    }

}

