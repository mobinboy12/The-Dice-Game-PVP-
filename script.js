'use strict';

const score0 = document.querySelector("#score--0");
const score1 = document.querySelector("#score--1");
const player0 = document.querySelector(".player--0");
const player1 = document.querySelector(".player--1");
const currentScore0 = document.querySelector("#current--0");
const currentScore1 = document.querySelector("#current--1");
const diceHidden = document.querySelector(".dice");
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

score0.textContent = 0;
score1.textContent = 0;
diceHidden.classList.add('hidden');

const scores = [0, 0];
let currentScore = 0;
let activePlayer = 0;
let playing = true;

// switch player function
const switchPlayer = function () {
  document.querySelector("#current--" + activePlayer).textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0.classList.toggle("player--active");
  player1.classList.toggle("player--active");
};

// roll dice
btnRoll.addEventListener('click', function () {
  if (playing) {
    const dice = Math.trunc(Math.random() * 6) + 1;
    console.log(dice);

    diceHidden.classList.remove('hidden');
    diceHidden.src = "dice-" + dice + ".png";

    if (dice !== 1) {
      currentScore += dice;
      document.querySelector("#current--" + activePlayer).textContent = currentScore;
    } else {
      switchPlayer();
    }
  }
});

// hold score
btnHold.addEventListener('click', function () {
  if (playing) {
    scores[activePlayer] += currentScore;
    document.querySelector("#score--" + activePlayer).textContent = scores[activePlayer];

    if (scores[activePlayer] >= 100) {
      playing = false;
      diceHidden.classList.add('hidden');
      document.querySelector(".player--" + activePlayer).classList.add("player--winner");
      document.querySelector(".player--" + activePlayer).classList.remove("player--active");
    } else {
      switchPlayer();
    }
  }
});

// new game
btnNew.addEventListener('click', function () {
  scores[0] = 0;
  scores[1] = 0;
  currentScore = 0;
  activePlayer = 0;
  playing = true;

  score0.textContent = 0;
  score1.textContent = 0;
  currentScore0.textContent = 0;
  currentScore1.textContent = 0;

  diceHidden.classList.add('hidden');
  player0.classList.add("player--active");
  player1.classList.remove("player--active");
  player0.classList.remove("player--winner");
  player1.classList.remove("player--winner");
});
