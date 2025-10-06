import { DEFAULT_CANVAS_HEIGHT, DEFAULT_CANVAS_WIDTH } from "../../constants";

export default function (p) {
  p.setup = function () {
    p.createCanvas(DEFAULT_CANVAS_WIDTH, DEFAULT_CANVAS_HEIGHT);
  };

  p.draw = function () {
    p.background(220);
    p.ellipse(p.width / 2, p.height / 2, 100, 100);
  };
}
