const r = require("raylib");

const THICKNESS = 4;

const createGround = function (width) {
  const y = r.GetScreenHeight() + 100;

  const draw = function () {
    r.DrawLineEx({ x: 0, y }, { x: width, y }, THICKNESS, r.DARKGRAY);
  };

  return { y, thickness: THICKNESS, draw };
};

module.exports = createGround;
