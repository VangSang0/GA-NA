class Vector2{

    constructor(x, y) {

        if (typeof x !== 'number' || typeof y !== 'number') {
            throw new TypeError("Vector2 requires numbers");
        }

        this.x = x;
        this.y = y;
    }

    add(vector){

        this.x += vector.x;
        this.y += vector.y;

        return this;
    }

    clamp(minX, minY, maxX, maxY) {

        this.x = Math.max(minX, Math.min(this.x, maxX));
        this.y = Math.max(minY, Math.min(this.y, maxY));

        return this;
    }

    scale(s) {

        this.x *= s;
        this.y *= s;

        return this;
    }

    length() {
        return Math.hypot(this.x, this.y);
    }

    normalize() {

        const len = this.length();

        if (len !== 0) {
            this.x /= len;
            this.y /= len;
        }

        return this;
    }

    distanceTo(v) {
        return Math.hypot(this.x - v.x, this.y - v.y);
    }
}

export default Vector2;