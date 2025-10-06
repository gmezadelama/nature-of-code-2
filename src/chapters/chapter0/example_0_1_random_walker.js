// @ts-check
/// <reference path="../../../node_modules/@types/p5/global.d.ts" />

import { DEFAULT_CANVAS_HEIGHT, DEFAULT_CANVAS_WIDTH } from "../../constants";

class Walker {
  constructor(p) {
    this.p = p;
    this.x = p.width / 2;
    this.y = p.height / 2;
  }

  show() {
    this.p.stroke(0);
    this.p.strokeWeight(4);
    this.p.point(this.x, this.y);
  }

  step() {
    const stepX = this.p.random(-1, 1);
    const stepY = this.p.random(-1, 1);

    this.x += stepX;
    this.y += stepY;
  }
}

export default function (p) {
  let walker;

  p.setup = function () {
    p.createCanvas(DEFAULT_CANVAS_WIDTH, DEFAULT_CANVAS_HEIGHT);
    walker = new Walker(p);
    p.background(255);
  };

  p.draw = function () {
    walker.step();
    walker.show();
  };
}
