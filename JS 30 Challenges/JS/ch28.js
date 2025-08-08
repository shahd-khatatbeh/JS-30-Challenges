import { fetchUser } from '../modules/apiModule.js';

async function displayUser() {
    try {
        const user = await fetchUser(1);
        console.log('User:', user);
    } catch (error) {
        console.error('Error fetching user:', error);
    }
}

displayUser();