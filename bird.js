const r = require("raylib");
const config = require("./config");

const createBird = function (x, y) {
  const dimensions = {
    x,
    y,
    width: config.BIRD_SIZE,
    height: config.BIRD_SIZE,
  };
  let velocity = 0;

  const jump = function (strength) {
    velocity = -strength;
  };

  const isOnGround = function (floorY) {
    return dimensions.y >= floorY;
  };

  const update = function (gravity, dt, floorY) {
    velocity += gravity * dt;
    dimensions.y += velocity * dt;

    if (dimensions.y < 0) {
      dimensions.y = 0;
      velocity = 0;
    }

    if (isOnGround(floorY)) {
      dimensions.y = floorY;
      velocity = 0;
    }
  };

  const draw = function () {
    r.DrawRectangleRec(dimensions, r.YELLOW);
  };

  return { dimensions, jump, isOnGround, update, draw };
};

module.exports = createBird;
