const r = require("raylib");
const config = require("./config");
const createBird = require("./bird");
const createGround = require("./ground");
const createPipe = require("./pipe");
const geometry = require("./geometry");

const createGame = function () {
  const ground = createGround(config.WIDTH);
  const floorY = geometry.calculateRestingY(
    ground.y,
    ground.thickness,
    config.BIRD_SIZE,
  );

  let bird;
  let firstPipe;
  let secondPipe;
  let isGameOver = false;

  const createPipeAt = function (slot) {
    return createPipe(
      config.PIPE_START_X + slot * config.PIPE_SPACING,
      ground.y,
      config.PIPE_SPEED,
    );
  };

  const reset = function () {
    bird = createBird(config.BIRD_START_X, config.BIRD_START_Y);
    firstPipe = createPipeAt(0);
    secondPipe = createPipeAt(1);
    isGameOver = false;
  };

  const hasCollidedWithPipe = function (pipe) {
    const birdBounds = bird.getBounds();

    return (
      geometry.isColliding(birdBounds, pipe.getTopBounds()) ||
      geometry.isColliding(birdBounds, pipe.getBottomBounds())
    );
  };

  const handleGameRestart = function () {
    if (r.IsKeyPressed(r.KEY_SPACE)) {
      reset();
    }
  };

  const update = function (dt) {
    if (isGameOver) {
      handleGameRestart();
      return;
    }

    if (r.IsKeyPressed(r.KEY_SPACE) || r.IsKeyPressed(r.KEY_UP)) {
      bird.jump(config.FLAP);
    }

    bird.update(config.GRAVITY, dt, floorY);
    firstPipe.update(dt, secondPipe.getX(), config.PIPE_SPACING);
    secondPipe.update(dt, firstPipe.getX(), config.PIPE_SPACING);

    isGameOver =
      bird.hasReachedGround(floorY) ||
      hasCollidedWithPipe(firstPipe) ||
      hasCollidedWithPipe(secondPipe);
  };

  const drawGameOver = function () {
    if (!isGameOver) {
      return;
    }

    r.DrawText("GAME OVER", 400, 90, 30, r.BLACK);
    r.DrawText("PRESS SPACE TO RESTART", 370, 130, 20, r.BLACK);
  };

  const draw = function () {
    r.BeginDrawing();
    r.ClearBackground(r.WHITE);
    r.DrawRectangleGradientV(
      0,
      0,
      r.GetScreenWidth(),
      r.GetScreenHeight(),
      r.BLUE,
      r.WHITE,
    );

    ground.draw();
    firstPipe.draw();
    secondPipe.draw();
    bird.draw();
    drawGameOver();

    r.EndDrawing();
  };

  reset();

  return { update, draw };
};

module.exports = createGame;
