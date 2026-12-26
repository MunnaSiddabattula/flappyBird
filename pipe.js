const r = require("raylib");

const GAP = 110;
const GAP_MIN = 20;
const PIPE_WIDTH = 48;

const randomBetween = function (from, to) {
  return Math.floor(Math.random() * (to - from) + from);
};

const createPipe = function (x, groundY, speed) {
  const top = { x: 0, y: 0, width: PIPE_WIDTH, height: 0 };
  const bottom = { x: 0, y: 0, width: PIPE_WIDTH, height: 0 };

  const place = function (newX) {
    const gapY = randomBetween(GAP_MIN, groundY - GAP - GAP_MIN);

    top.x = newX;
    top.height = gapY;
    bottom.x = newX;
    bottom.y = gapY + GAP;
    bottom.height = groundY - gapY - GAP;
  };

  const update = function (dt, lastX, spacing) {
    top.x -= speed * dt;
    bottom.x = top.x;

    if (top.x + PIPE_WIDTH < 0) {
      place(lastX + spacing);
    }
  };

  const draw = function () {
    r.DrawRectangleRec(top, r.DARKGREEN);
    r.DrawRectangleRec(bottom, r.DARKGREEN);
  };

  const getX = function () {
    return top.x;
  };

  place(x);

  return { top, bottom, update, draw, getX };
};

module.exports = createPipe;
