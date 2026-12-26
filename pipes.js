const config = require("./config");
const createPipe = require("./pipe");
const geometry = require("./geometry");

const isHittingPipe = function (pipe, birdBounds) {
  return (
    geometry.isColliding(birdBounds, pipe.getTopBounds()) ||
    geometry.isColliding(birdBounds, pipe.getBottomBounds())
  );
};

const createPipes = function (groundY) {
  const pipes = {};

  const eachSlot = function (action) {
    for (let slot = 0; slot < config.PIPE_COUNT; slot++) {
      action(slot);
    }
  };

  const getPreviousSlot = function (slot) {
    return (slot + config.PIPE_COUNT - 1) % config.PIPE_COUNT;
  };

  const reset = function () {
    eachSlot(function (slot) {
      pipes[slot] = createPipe(
        config.PIPE_START_X + slot * config.PIPE_SPACING,
        groundY,
        config.PIPE_SPEED,
      );
    });
  };

  const update = function (dt) {
    eachSlot(function (slot) {
      const previous = pipes[getPreviousSlot(slot)];

      pipes[slot].update(dt, previous.getX(), config.PIPE_SPACING);
    });
  };

  const draw = function () {
    eachSlot(function (slot) {
      pipes[slot].draw();
    });
  };

  const isHitting = function (birdBounds) {
    // for (let slot = 0; slot < config.PIPE_COUNT; slot++) {
    //   if (isHittingPipe(pipes[slot], birdBounds)) {
    //     return true;
    //   }
      return pipes.some(isHitting(birdBounds))
    }

    return false;
  };

  return { reset, update, draw, isHitting };
};

module.exports = createPipes;
