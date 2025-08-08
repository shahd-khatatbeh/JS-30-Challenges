import { area as circleArea } from '../modules/circle.js';
import { area as squareArea } from '../modules/square.js';

import { area as circleAreaFromShapes, area as squareAreaFromShapes } from '../modules/shapes2.js';

console.log('Circle area (radius 3):', circleArea(3));
console.log('Square area (side 4):', squareArea(4));

console.log('Circle area (shapes):', circleAreaFromShapes(3));
console.log('Square area (shapes):', squareAreaFromShapes(4))