const r = require("raylib");

const randomBetween = function (from, to) {
    return Math.floor(Math.random() * (to - from) + from);
}

const rightEdge = function (obstacles) {
    let edge = 0;
    for (const o of obstacles) {
        const { x, width } = o.dimensions;
        const end = x + width;
        if (end > edge) edge = end
    }
    return edge;
}

const randomObstacle = function (previous, x) {
    const start = 1;
    const end = 3;
    const { y, height: pHeight } = previous.dimensions;
    const { color, velocity } = previous;
    const width = randomBetween(start, end) * 16; // 1 and 5??
    const height = randomBetween(start, end) * 16; // 1 and 4??
    return create(x, y + pHeight - height, width, height, color, velocity);
}

const create = function (width, height, color, velocity) {
    return {
        dimensions: { x: 0, y: r.GetScreenHeight() / 2, width, height }, color, velocity
    }
}

const update = function (obstacles, dt, minGap, maxGap) {
    for (const obst of obstacles) {

        const { velocity } = obst;
        obst.dimensions.x -= velocity * dt;
        respawnObstacle(obstacles, obst, minGap, maxGap);

    }
}

// randomBetween(start end)

const respawnObstacle = function (obstacles, obst, minGap, maxGap) {
    const { x, width } = obst.dimensions;
    if (x + width >= 0) {
        return;
    }
    const initialPos = Math.floor(Math.max(rightEdge(obstacles), r.GetScreenWidth()));
    const newX = (initialPos + randomBetween(minGap, maxGap));
    obstacles.shift();
    obstacles.push(randomObstacle(obst, newX));
}



const draw = function (obstacles) {
    for (const obstacle of obstacles) {
        r.DrawRectangleRec(obstacle.dimensions, obstacle.color);
    }
}

module.exports = {
    draw,
    create,
    update,
}