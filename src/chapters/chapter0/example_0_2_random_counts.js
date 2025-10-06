// @ts-check
/// <reference path="../../../node_modules/@types/p5/global.d.ts" />

import { DEFAULT_CANVAS_HEIGHT, DEFAULT_CANVAS_WIDTH } from "../../constants";

export default function (p) {
  let randomCounts = [];
  let total = 20;

  p.setup = function () {
    p.createCanvas(DEFAULT_CANVAS_WIDTH, DEFAULT_CANVAS_HEIGHT);
    for (let i = 0; i < total; i++) {
      randomCounts[i] = 0;
    }
    p.background(255);
  };

  p.draw = function () {
    if (randomCounts.some((c) => c > p.height - 20)) return;
    p.background(255);
    let index = p.floor(p.random(randomCounts.length));
    randomCounts[index]++;
    p.stroke(0);
    p.fill(127);
    let w = p.width / randomCounts.length;

    for (let x = 0; x < randomCounts.length; x++) {
      p.rect(x * w, p.height - randomCounts[x], w - 1, randomCounts[x]);
    }
  };
}
