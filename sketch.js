const r = require("raylib");

const d = require("./bird.js");
const o = require("./obstacles.js");
const geometry = require("./geometry.js")

const running = function () {
  return !r.WindowShouldClose();
}

const setup = function () {
  const WIDTH = 1024;
  const HEIGHT = 256;
  const FPS = 300;

  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(WIDTH, HEIGHT, "Dino Run");
  r.SetTargetFPS(FPS);

  const targetFPS = 60
  const GRAVITY = -(1.8 * (targetFPS * targetFPS));
  const initialDinoVelocity = 18 * targetFPS;

  const dino = d.create(initialDinoVelocity);

  const obstDefaults = {
    obstVelocity: 5 * 60,
    obstGap: 200,
    obstStart: 256
  };
  const obstacles = [];
  createObstacles(obstacles, obstDefaults); // groundLevel

  const isGameOver = false;
  const maxGap = 550;
  const minGap = 200;

  return {
    // screen: {}
    screen: {
      WIDTH,
      HEIGHT,
      FPS,
    },
    dino,
    obstacles,
    GRAVITY,
    isGameOver,
    minGap,
    maxGap,
    // why gap seaprate
  };
}

const createObstacles = function (obstacles, defaults) { // hav
  // defaults required for creating obs

  for (i = 1; i <= 4; i++) {
    const obstacle = o.create(
      16, 32, r.MAROON, defaults.obstVelocity); // useGroundLevel

    obstacles.push(obstacle);
  }
}

const drawISGameOver = function (isGameOver) {
  if (isGameOver) {
    r.DrawText("GAME OVER", 300, 75, 30, r.BLACK);
  }
}

const isCollided = function (dino, obstacles) {
  for (const obstacle of obstacles) {
    if (geometry.checkCollisionRecs(dino.dimensions, obstacle.dimensions)) {
      return true;
    }
  }
  return false;
}

const update = function (world) {
  const dt = r.GetFrameTime();
  world.isGameOver = isCollided(world.dino, world.obstacles);

  if (world.isGameOver) {
    return;
  }

  if (r.IsKeyPressed(r.KEY_SPACE) ||
    r.IsKeyPressed(r.KEY_UP) ||
    r.IsKeyPressed(r.KEY_W)) {
    d.updateJumpState(world.dino.jumpProps)
  }

  d.update(world.dino, world.GRAVITY, dt);
  o.update(world.obstacles, dt, world.minGap, world.maxGap); // why hard coded?
}

const draw = function (world) {
  r.BeginDrawing();
  r.ClearBackground(r.WHITE);

  drawISGameOver(world.isGameOver);
  o.draw(world.obstacles);
  d.draw(world.dino.dimensions, world.dino.color);

  r.EndDrawing();
}

const teardown = function () {
  r.CloseWindow();
}

module.exports = {
  running,
  setup,
  update,
  draw,
  teardown,
};
