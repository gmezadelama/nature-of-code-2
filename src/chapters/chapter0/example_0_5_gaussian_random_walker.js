// @ts-check
/// <reference path="../../../node_modules/@types/p5/global.d.ts" />

import { DEFAULT_CANVAS_HEIGHT, DEFAULT_CANVAS_WIDTH } from "../../constants";

class Walker {
  constructor(p, median, stdev, canvasWidth, canvasHeight) {
    this.p = p;
    this.x = p.width / 2;
    this.y = p.height / 2;
    this.median = median;
    this.stdev = stdev;
    this.canvasWidth = canvasWidth;
    this.canvasHeight = canvasHeight;
  }

  setStDev(stdev) {
    this.stdev = stdev;
  }

  show() {
    this.p.stroke(0);
    this.p.strokeWeight(4);
    this.p.point(this.x, this.y);
  }

  step() {
    let xDistance = this.p.randomGaussian(this.median, this.stdev);
    let yDistance = this.p.randomGaussian(this.median, this.stdev);

    if (this.x + xDistance < 0 || this.x + xDistance > this.canvasWidth) {
      xDistance = -xDistance;
    }

    if (this.y + yDistance < 0 || this.y + yDistance > this.canvasHeight) {
      yDistance = -yDistance;
    }

    this.x += xDistance;
    this.y += yDistance;
  }
}

export default function (p) {
  let canvas;
  let walker;
  const Median = 0;
  let lastStDSliderValue = 5;
  let stDLabel;
  let stDSlider;

  p.setup = function () {
    canvas = p.createCanvas(DEFAULT_CANVAS_WIDTH, DEFAULT_CANVAS_HEIGHT);
    positionSlider();
    walker = new Walker(
      p,
      Median,
      lastStDSliderValue,
      canvas.width,
      canvas.height
    );
    p.background(255);
  };

  function updateWalker() {
    walker.setStDev(lastStDSliderValue);
  }

  function positionSlider() {
    if (!stDSlider) stDSlider = p.createSlider(1, 10, lastStDSliderValue, 1);
    if (!stDLabel)
      stDLabel = p.createP(
        `Median: ${Median} - Standard Deviation: ${stDSlider.value()}`
      );
    let canvasPos = canvas.position();
    stDLabel.position(canvasPos.x + 10, canvasPos.y - 10);
    stDSlider.position(canvasPos.x + 10, canvasPos.y + 20);
  }

  p.draw = function () {
    let stDSliderValue = stDSlider.value();
    if (stDSliderValue !== lastStDSliderValue) {
      lastStDSliderValue = stDSliderValue;
      stDLabel.html(
        `Median: ${Median} - Standard Deviation: ${stDSliderValue}`
      );
      p.background(255);
      updateWalker();
    }
    walker.step();
    walker.show();
  };
}
