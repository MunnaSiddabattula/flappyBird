const r = require("raylib");

const create = function (initialVelocity) {


    return {
        dimensions: { x: 100, y: r.GetScreenHeight() / 2, width: 32, height: 48 }, color: r.DARKGREEN, // rects
        jumpProps: { initialPos: r.GetScreenHeight() / 2, currentVelocity: initialVelocity, initialVelocity, isJumping: false },
    }
}

const isOnGround = function (y, pos) {
    return (y >= pos);
}

const updateJumpState = function (dino) {
    dino.isJumping = true;
}

const reset = function (dino) {
    const { initialPos, initialVelocity } = dino.jumpProps;
    dino.jumpProps.currentVelocity = initialVelocity;
    dino.dimensions.y = initialPos;
    dino.jumpProps.isJumping = false;

}

const update = function (dino, gravity, dt) {
    if (dino.jumpProps.isJumping) {
        dino.jumpProps.currentVelocity += gravity * dt;
        dino.dimensions.y -= dino.jumpProps.currentVelocity * dt;

        if (isOnGround(dino.dimensions.y, dino.jumpProps.initialPos)) {
            reset(dino);
        }
    }

}
const draw = function (dimensions, color) {

    r.DrawRectangleRec(dimensions, color)
}

module.exports = {
    draw,
    create,
    update,
    updateJumpState,
}