const grid = document.querySelector('.grid');
const spanPlayer = document.querySelector('.player');
const timer = document.querySelector('.timer');

const car = [
    'audi-v8-dtm',
    'bmw-m3-e36',
    'bmw-v12-lmr',
    'ford-cosworth',
    'mclaren-f1-gtr',
    'mercedes-benz-190e',
    'mercedes-benz-clk-gtr',
    'nissan-skyline-r33',
    'opel-calibra-v6-dtm',
    'porsche-911-gt1',
    'porsche-962c',
    'porsche-911-GT2'
];

function createElement(tag, className) {
    const element = document.createElement(tag);
    element.className = className;
    return element;
  }
  
  let firstCard = '';
  let secondCard = '';
  
function checkEndGame() {
    const disabledCards = document.querySelectorAll('.disabled-card');

    if (disabledCards.length === 24) {
        clearInterval(this.loop);
        alert(`Parabéns, ${spanPlayer.innerHTML}! Seu tempo foi de: ${timer.innerHTML} segundos.`);
    }
}
  
let isChecking = false;

function checkCards() {
    if (isChecking) return;
    isChecking = true;

    const firstCar = firstCard.getAttribute('data-car');
    const secondCar = secondCard.getAttribute('data-car');

    if (firstCar === secondCar) {
        firstCard.firstChild.classList.add('disabled-card');
        secondCard.firstChild.classList.add('disabled-card');

        firstCard = '';
        secondCard = '';
        checkEndGame();
    } else {
        setTimeout(() => {
            firstCard.classList.remove('reveal-card');
            secondCard.classList.remove('reveal-card');

            firstCard = '';
            secondCard = '';
        }, 500);
    }

    setTimeout(() => {
        isChecking = false;
    }, 600);
};
  
function revealCard({ target }) {
  const card = target.closest('.card');

  if (!card) return;

  if (card.classList.contains('reveal-card')) {
    return;
  }

  if (card === firstCard) {
    return;
  }

  if (firstCard === '') {
    card.classList.add('reveal-card');
    firstCard = card;

  } else if (secondCard === '') {
    card.classList.add('reveal-card');
    secondCard = card;

    checkCards();
  }
}
  
function createCard(car) {
  const card = createElement('div', 'card');
  const front = createElement('div', 'face front');
  const back = createElement('div', 'face back');

  const img = document.createElement('img');
  img.src = `../assets/img/${car}.jpg`;
  img.alt = car;

  front.appendChild(img);

  card.appendChild(front);
  card.appendChild(back);

  card.addEventListener('click', revealCard);
  card.setAttribute('data-car', car);

  return card;
}


function loadGame(){
  const duplicatecar = [...car, ...car];

  const shuffledArray = duplicatecar.sort(() => Math.random() - 0.5);

  shuffledArray.forEach((car) => {
    const card = createCard(car);
    grid.appendChild(card);
  });
}

function startTimer() {
  this.loop = setInterval(() => {
    const currentTime = +timer.innerHTML;
    timer.innerHTML = currentTime + 1;
  }, 1000);
}

spanPlayer.innerHTML = localStorage.getItem('player');
startTimer();
loadGame();
