// @ts-check
/// <reference path="../../../node_modules/@types/p5/global.d.ts" />

import { DEFAULT_CANVAS_HEIGHT, DEFAULT_CANVAS_WIDTH } from "../../constants";

class Walker {
  constructor(p, canvasWidth, canvasHeight) {
    this.p = p;
    this.x = p.width / 2;
    this.y = p.height / 2;
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
  }

  show() {
    this.p.stroke(0);
    this.p.strokeWeight(4);
    this.p.point(this.x, this.y);
  }

  acceptReject() {
    while (true) {
      let r1 = this.p.random(1);
      let probability = this.p.sq(r1);
      let r2 = this.p.random(1);
      if (r2 < probability) {
        return r1;
      }
    }
  }

  step() {
    let step = 5;
    let stepX = this.acceptReject() * step * (this.p.random() < 0.5 ? -1 : 1);
    let stepY = this.acceptReject() * step * (this.p.random() < 0.5 ? -1 : 1);
    if (this.x + stepX < 0 || this.x + stepX > this.canvasWidth) {
      stepX = -stepX;
    }
    if (this.y + stepY < 0 || this.y + stepY > this.canvasHeight) {
      stepY = -stepY;
    }

    this.x += stepX;
    this.y += stepY;
  }
}

export default function (p) {
  let canvas;
  let walker;

  p.setup = function () {
    canvas = p.createCanvas(DEFAULT_CANVAS_WIDTH, DEFAULT_CANVAS_HEIGHT);
    walker = new Walker(p, canvas.width, canvas.height);
    p.background(255);
  };

  p.draw = function () {
    walker.step();
    walker.show();
  };
}
