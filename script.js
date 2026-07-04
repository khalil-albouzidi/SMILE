const JokeUrl = 'https://official-joke-api.appspot.com/random_joke';

/*============ FORMS ===========*/
const jokeForm = document.getElementById('JokeForm');
//const commentForm = document.getElementById('commentForm');

// Responsive Burger Menu Handler
const burgerMenu = document.getElementById('burgerMenu');
const navMenu = document.getElementById('navMenu');

burgerMenu.addEventListener('click', () => {
    burgerMenu.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        burgerMenu.classList.remove('active');
        navMenu.classList.remove('active');
    });
});



jokeForm.addEventListener('submit', (event) =>{
    event.preventDefault();

    addNewJoke(JokeUrl);
})

async function addNewJoke(jokeUrl) {

    const jokeZone = document.getElementById('line');
    const jokePucnhLine = document.getElementById('punchline');
    const buttons = document.getElementById('btn');

    try{
        jokeZone.textContent = "Loading...";
        jokePucnhLine.textContent = "";
        await fetch(jokeUrl)
        .then((response) => {
            if (!response.ok){
                if (response.status === 404){console.log('Not Founded!')}
                else{console.log('there is an error, code status : ', response.status)}
                return;
            }
            return response.json();
        })
        .then((data) =>{
            jokeZone.textContent = data.setup;
            jokePucnhLine.textContent = data.punchline;

        })
    }
    catch(error){
        jokeZone.textContent = error;
    }
}