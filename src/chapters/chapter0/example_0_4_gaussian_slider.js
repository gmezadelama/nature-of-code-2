// @ts-check
/// <reference path="../../../node_modules/@types/p5/global.d.ts" />

import { DEFAULT_CANVAS_HEIGHT, DEFAULT_CANVAS_WIDTH } from "../../constants";

export default function (p) {
  let canvas;
  let stDSlider;
  let stDLabel;
  let dotsSlider;
  let dotsLabel;
  const Median = 400;
  const Radius = 50;
  let lastStDSliderValue = -1;
  let lastDotsSliderValue = -1;

  p.setup = function () {
    canvas = p.createCanvas(DEFAULT_CANVAS_WIDTH, DEFAULT_CANVAS_HEIGHT);

    positionSliders();

    p.background(255);
  };

  function positionSliders() {
    if (!stDSlider) stDSlider = p.createSlider(0, 100, 50);
    if (!stDLabel)
      stDLabel = p.createP(`Standard Deviation: ${stDSlider.value()}`);
    let canvasPos = canvas.position();
    stDLabel.position(canvasPos.x + 10, canvasPos.y - 10);
    stDSlider.position(canvasPos.x + 10, canvasPos.y + 20);

    if (!dotsSlider) dotsSlider = p.createSlider(10, 500, 100, 10);
    if (!dotsLabel)
      dotsLabel = p.createP(`Number of Dots: ${dotsSlider.value()}`);
    canvasPos = canvas.position();
    dotsLabel.position(canvasPos.x + canvas.width - 170, canvasPos.y - 10);
    dotsSlider.position(canvasPos.x + canvas.width - 170, canvasPos.y + 20);
  }

  p.draw = function () {
    let stDSliderValue = stDSlider.value();
    let dotsSliderValue = dotsSlider.value();
    if (
      stDSliderValue === lastStDSliderValue &&
      dotsSliderValue === lastDotsSliderValue
    )
      return;
    lastStDSliderValue = stDSliderValue;
    lastDotsSliderValue = dotsSliderValue;
    stDLabel.html(`Standard Deviation: ${stDSliderValue}`);
    dotsLabel.html(`Number of Dots: ${dotsSliderValue}`);
    p.background(255);
    let x;
    for (let i = 0; i < dotsSliderValue; i++) {
      x = p.randomGaussian(Median, stDSlider.value());
      drawCircle(x);
    }
  };

  function randomColor() {
    return p.color(p.random(100, 255), p.random(100, 255), p.random(100, 255));
  }

  function drawCircle(x) {
    const posY = p.height / 2;
    const c = randomColor();
    p.fill(c);
    p.ellipse(x, posY, Radius, Radius);
  }
}
