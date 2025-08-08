import { callB, greetFromA } from '../modules/moduleA.js';
import { callA, greetFromB } from '../modules/moduleB.js';

console.log(greetFromA()); 
console.log(greetFromB());  
console.log(callB()); 
console.log(callA()); 