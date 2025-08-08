document.getElementById('loadBtn').addEventListener('click', async () => {
    const name = document.getElementById('nameInput').value;
    const module = await import('../modules/lazyModule.js');
    const message = module.greet(name);
    document.getElementById('greeting').textContent = message;
});
