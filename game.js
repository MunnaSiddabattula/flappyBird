const r = require("raylib");
const config = require("./config");
const createBird = require("./bird");
const createGround = require("./ground");
const createPipes = require("./pipes");
const geometry = require("./geometry");

const createGame = function () {
  const ground = createGround(config.WIDTH);
  const floorY = geometry.calculateRestingY(
    ground.y,
    ground.thickness,
    config.BIRD_SIZE,
  );
  const pipes = createPipes(ground.y);

  let bird;
  let isGameOver = false;

  const reset = function () {
    bird = createBird(config.BIRD_START_X, config.BIRD_START_Y);
    pipes.reset();
    isGameOver = false;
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

    bird.move(config.GRAVITY, dt);
    bird.keepInBounds(floorY);
    pipes.update(dt);

    isGameOver =
      bird.hasReachedGround(floorY) || pipes.isHitting(bird.getBounds());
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
    pipes.draw();
    bird.draw();
    drawGameOver();

    r.EndDrawing();
  };

  reset();

  return { update, draw };
};

module.exports = createGame;
