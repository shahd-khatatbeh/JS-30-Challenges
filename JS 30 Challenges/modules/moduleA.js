import { greetFromB } from './moduleB.js';

export function greetFromA() {
    return 'Hello from A';
}

export function callB() {
    return greetFromB();
}