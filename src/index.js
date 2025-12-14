"use strict";

let totalVolume = 0;
let outerDiameter = 0.5;
const thickness = 0.01;

for (let i = 0; i < 12; i++) {
  const innerRadius = outerDiameter / 2 - thickness;
  const volume = (4 / 3) * Math.PI * innerRadius ** 3;

  totalVolume += volume;
  outerDiameter += 2 * thickness;
}

console.log(totalVolume.toFixed(3), "м³");
