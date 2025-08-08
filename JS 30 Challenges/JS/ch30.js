import { captureInput } from '../modules/input.js';

function handleUserInput(value) {
    const display = document.getElementById('display');
    display.textContent = `You typed: ${value}`;
}

captureInput('userInput', handleUserInput);