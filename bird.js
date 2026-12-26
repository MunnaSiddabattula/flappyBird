const r = require("raylib");
const config = require("./config");

const createBird = function (x, y) {
  const bounds = {
    x,
    y,
    width: config.BIRD_SIZE,
    height: config.BIRD_SIZE,
  };
  let verticalVelocity = 0;

  const getBounds = function () {
    return { ...bounds };
  };

  const jump = function (strength) {
    verticalVelocity = -strength;
  };

  const move = function (gravity, dt) {
    verticalVelocity += gravity * dt;
    bounds.y += verticalVelocity * dt;
  };

  const hasReachedGround = function (floorY) {
    return bounds.y >= floorY;
  };

  const keepInBounds = function (floorY) {
    if (bounds.y < 0) {
      bounds.y = 0;
      verticalVelocity = 0;
    }

    if (hasReachedGround(floorY)) {
      bounds.y = floorY;
      verticalVelocity = 0;
    }
  };

  const draw = function () {
    r.DrawRectangleRec(bounds, r.YELLOW);
  };

  return {
    getBounds,
    jump,
    move,
    hasReachedGround,
    keepInBounds,
    draw,
  };
};

module.exports = createBird;
