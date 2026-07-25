const btnEl= document.getElementById('btn');
const jokeEl= document.getElementById('joke');
const apikey='FY1i9IVMxtH3WS7RYwu0hKrKEgfX5HJ0vkZSZhIu';
const opt= {
    method: 'GET',
    headers:{
        'X-Api-Key': apikey,
    },
};
const apiURL= 'https://api.api-ninjas.com/v1/dadjokes';
async function getJoke(){
    try{
    jokeEl.innerText= 'Loading...';
    btnEl.disabled= true;
    btnEl.innerText= 'Loading...';
    const response= await fetch(apiURL,opt);
    const d= await response.json();

    btnEl.disabled= false;
    btnEl.innerText= 'Tell me a Joke';

    jokeEl.innerText= d[0].joke;
    } 
    catch(error){
        jokeEl.innerText= 'An error happened, try again later.';
        btnEl.disabled= false;
        btnEl.innerText= 'Tell me a Joke';
    }
}
btnEl.addEventListener('click', getJoke);