import { greetFromA } from './moduleA.js';

export function greetFromB() {
    return 'Hello from B';
}

export function callA() {
    return greetFromA();
}