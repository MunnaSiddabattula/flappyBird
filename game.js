const r = require("raylib");
const config = require("./config");
const createBird = require("./bird");
const createGround = require("./ground");
const createPipe = require("./pipe");
const geometry = require("./geometry");

const BIRD_START_X = 100;
const BIRD_START_Y = 100;
const PIPE_START_X = 600;

const createGame = function () {
  const ground = createGround(config.WIDTH);
  const floorY = geometry.restingY(
    ground.y,
    ground.thickness,
    config.BIRD_SIZE,
  );

  let bird;
  let pipeA;
  let pipeB;
  let isGameOver = false;

  const reset = function () {
    bird = createBird(BIRD_START_X, BIRD_START_Y);
    pipeA = createPipe(PIPE_START_X, ground.y, config.PIPE_SPEED);
    pipeB = createPipe(
      PIPE_START_X + config.SPACING,
      ground.y,
      config.PIPE_SPEED,
    );
    isGameOver = false;
  };

  const hitPipe = function (pipe) {
    return (
      geometry.isColliding(bird.dimensions, pipe.top) ||
      geometry.isColliding(bird.dimensions, pipe.bottom)
    );
  };

  const restartOnSpace = function () {
    if (r.IsKeyPressed(r.KEY_SPACE)) {
      reset();
    }
  };

  const update = function (dt) {
    if (isGameOver) {
      restartOnSpace();
      return;
    }

    if (r.IsKeyPressed(r.KEY_SPACE) || r.IsKeyPressed(r.KEY_UP)) {
      bird.jump(config.FLAP);
    }

    bird.update(config.GRAVITY, dt, floorY);
    pipeA.update(dt, pipeB.getX(), config.SPACING);
    pipeB.update(dt, pipeA.getX(), config.SPACING);

    isGameOver = bird.isOnGround(floorY) || hitPipe(pipeA) || hitPipe(pipeB);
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
    pipeA.draw();
    pipeB.draw();
    bird.draw();
    drawGameOver();

    r.EndDrawing();
  };

  reset();

  return { update, draw };
};

module.exports = createGame;
