import { url, timeout, retryCount } from '../modules/config.js';

function fetchData() {
    console.log(`Fetching data from: ${url}`);
    console.log(`Timeout set to: ${timeout} ms`);
    console.log(`Retry count: ${retryCount}`);
}

fetchData();