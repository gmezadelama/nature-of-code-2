import p5 from "p5";

// Import your sketches
import example01 from "./chapters/chapter0/example_0_1_random_walker.js";
import example02 from "./chapters/chapter0/example_0_2_random_counts.js";
import example03 from "./chapters/chapter0/example_0_3_random_walker_mouse_pointer.js";
import example04 from "./chapters/chapter0/example_0_4_gaussian_slider.js";
import example05 from "./chapters/chapter0/example_0_5_gaussian_random_walker.js";
import example06 from "./chapters/chapter0/example_0_6_random_walker_custom.js";
import example07 from "./chapters/chapter0/example_0_7_random_walker_noise.js";
import example1 from "./chapters/chapter1/example_1_1_ellipse.js";
import example2 from "./chapters/chapter1/example_1_2_rect.js";

const sketchNames = [
  "Chapter  0 - Example 1: Random Walker",
  "Chapter  0 - Example 2: Random Counts",
  "Chapter  0 - Example 3: Random Walker with Mouse Pointer",
  "Chapter  0 - Example 4: Gaussian Slider",
  "Chapter  0 - Example 5: Gaussian Random Walker",
  "Chapter  0 - Example 6: Random Walker with Custom Distribution",
  "Chapter  0 - Example 7: Random Walker with Noise",
  "Chapter  1 - Example 1",
  "Chapter  1 - Example 2",
];

// Organize them
const sketches = {
  [sketchNames[0]]: example01,
  [sketchNames[1]]: example02,
  [sketchNames[2]]: example03,
  [sketchNames[3]]: example04,
  [sketchNames[4]]: example05,
  [sketchNames[5]]: example06,
  [sketchNames[6]]: example07,
  [sketchNames[7]]: example1,
  [sketchNames[8]]: example2,
};

// Desired default sketch
const defaultSketch = sketchNames[6];

let currentP5 = null;

// Populate dropdown
const selector = document.getElementById("sketchSelector");

for (const name in sketches) {
  const option = document.createElement("option");
  option.value = name;
  option.textContent = name;
  selector.appendChild(option);
}

// Set default selection
selector.value = defaultSketch;

// run button
const runButton = document.getElementById("runButton");
runButton.addEventListener("click", () => {
  if (currentP5) {
    currentP5.remove(); // remove previous sketch
  }
  currentP5 = new p5(
    sketches[selector.value],
    document.getElementById("sketch-container")
  );
});

// Load selected sketch
function loadSketch(name) {
  if (currentP5) {
    currentP5.remove(); // remove previous sketch
  }
  currentP5 = new p5(
    sketches[name],
    document.getElementById("sketch-container")
  );
}

// Load the first one by default
loadSketch(selector.value);

// When user changes selection
selector.addEventListener("change", (e) => {
  loadSketch(e.target.value);
});
