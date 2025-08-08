document.getElementById('greetBtn').addEventListener('click', async () => {
    const name = document.getElementById('nameInput').value;
    const module = await import('../modules/utilsHelper.js');
    const greeting = module.greet(name);
    document.getElementById('greeting').textContent = greeting;
});