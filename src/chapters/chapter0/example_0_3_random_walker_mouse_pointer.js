// @ts-check
/// <reference path="../../../node_modules/@types/p5/global.d.ts" />

import { DEFAULT_CANVAS_HEIGHT, DEFAULT_CANVAS_WIDTH } from "../../constants";

class Walker {
  constructor(p) {
    this.p = p;
    this.x = p.width / 2;
    this.y = p.height / 2;
    this.up = 0.5;
    this.left = 0.5;
    this.right = 0.5;
    this.down = 0.5;
  }

  show() {
    this.paintProbabilities();
    this.p.stroke(0);
    this.p.strokeWeight(4);
    this.p.point(this.x, this.y);
  }

  step() {
    this.resetProbabilitiesBasedOnMouse();
    const vProbability = this.p.random(1);
    const hProbability = this.p.random(1);

    this.y += vProbability < this.up ? -1 : 1;
    this.x += hProbability < this.left ? -1 : 1;
  }

  resetProbabilitiesBasedOnMouse() {
    this.up = this.p.mouseY < this.y ? 0.75 : 0.25;
    this.left = this.p.mouseX < this.x ? 0.75 : 0.25;
    this.down = 1 - this.up;
    this.right = 1 - this.left;
  }

  paintProbabilities() {
    this.p.noStroke();
    this.p.fill(255);
    this.p.rect(0, 0, 200, 110);
    this.p.textSize(16);
    this.p.fill(0);
    this.p.text(
      `Mouse: (${this.p.mouseX.toFixed(2)}, ${this.p.mouseY.toFixed(2)})`,
      10,
      20
    );
    this.p.text(`Up: ${this.up.toFixed(2)}`, 10, 40);
    this.p.text(`Right: ${this.right.toFixed(2)}`, 10, 60);
    this.p.text(`Down: ${this.down.toFixed(2)}`, 10, 80);
    this.p.text(`Left: ${this.left.toFixed(2)}`, 10, 100);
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
