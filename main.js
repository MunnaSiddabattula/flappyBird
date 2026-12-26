const r = require("raylib");
const config = require("./config");
const createGame = require("./game");

const main = function () {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(config.WIDTH, config.HEIGHT, "Flappy Bird");
  r.SetTargetFPS(config.FPS);

  const game = createGame();

  while (!r.WindowShouldClose()) {
    game.update(r.GetFrameTime());
    game.draw();
  }

  r.CloseWindow();
};

main();
