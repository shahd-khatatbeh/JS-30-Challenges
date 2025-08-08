export function captureInput(inputId, callback) {
    const inputElement = document.getElementById(inputId);
    if (!inputElement) {
        console.error(`Element with id "${inputId}" not found.`);
        return;
    }
    inputElement.addEventListener('input', (event) => {
        callback(event.target.value);
    });
}