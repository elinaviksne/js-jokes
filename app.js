const btn = document.getElementById("btn");

btn.addEventListener("click", getJoke);

async function getJoke() {
    const type = document.getElementById("type").value;
    const amount = document.getElementById("amount").value.trim();

    const params = new URLSearchParams();

    if (type) params.append('type', type);
    if (amount) params.append('amount', amount);

    let apiUrl = 'https://v2.jokeapi.dev/joke/Any';

    if ([...params].length > 0) {
        apiUrl += '?' + params.toString();
    }

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        displayJokes(data);
    } catch (e) {
        console.log("error");
    }
}


function displayJokes(data) {
    const jokeElement = document.getElementById("joke");
    jokeElement.innerHTML = '';

    if (data.jokes) {
        const jokeParagraphs = data.jokes.map(joke => {
            if (joke.type === 'single') {
                return `<p>${joke.joke}</p>`;
            } else if (joke.type === 'twopart') {
                return `<p>${joke.setup} — ${joke.delivery}</p>`;
            }
            return '';
        }).join('');

        jokeElement.innerHTML = jokeParagraphs;
    } else {
        if (data.type === 'single') {
            jokeElement.textContent = data.joke;
        } else if (data.type === 'twopart') {
            jokeElement.textContent = `${data.setup} — ${data.delivery}`;
        } else {
            jokeElement.textContent = 'Nav derīgu joku šim pieprasījumam.';
        }
    }
}