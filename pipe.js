const r = require("raylib");

const GAP = 110;
const MIN_GAP_Y = 20;
const PIPE_WIDTH = 48;

const getRandomInteger = function (from, to) {
  return Math.floor(Math.random() * (to - from) + from);
};

const createPipe = function (x, groundY, speed) {
  const topPipe = { x: 0, y: 0, width: PIPE_WIDTH, height: 0 };
  const bottomPipe = { x: 0, y: 0, width: PIPE_WIDTH, height: 0 };

  const positionPipe = function (newX) {
    const gapY = getRandomInteger(MIN_GAP_Y, groundY - GAP - MIN_GAP_Y);

    topPipe.x = newX;
    topPipe.height = gapY;
    bottomPipe.x = newX;
    bottomPipe.y = gapY + GAP;
    bottomPipe.height = groundY - gapY - GAP;
  };

  const update = function (dt, lastX, spacing) {
    topPipe.x -= speed * dt;
    bottomPipe.x = topPipe.x;

    if (topPipe.x + PIPE_WIDTH < 0) {
      positionPipe(lastX + spacing);
    }
  };

  const draw = function () {
    r.DrawRectangleRec(topPipe, r.DARKGREEN);
    r.DrawRectangleRec(bottomPipe, r.DARKGREEN);
  };

  const getX = function () {
    return topPipe.x;
  };

  const getTopBounds = function () {
    return { ...topPipe };
  };

  const getBottomBounds = function () {
    return { ...bottomPipe };
  };

  positionPipe(x);

  return {
    getX,
    getTopBounds,
    getBottomBounds,
    update,
    draw,
  };
};

module.exports = createPipe;
