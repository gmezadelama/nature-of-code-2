import { DEFAULT_CANVAS_HEIGHT, DEFAULT_CANVAS_WIDTH } from "../../constants";

export default function (p) {
  p.setup = function () {
    p.createCanvas(DEFAULT_CANVAS_WIDTH, DEFAULT_CANVAS_HEIGHT);
  };

  p.draw = function () {
    p.background(100, 200, 255);
    p.rect(p.width / 2 - 25, p.height / 2 - 25, 50, 50);
  };
}
