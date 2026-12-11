const cards = document.querySelectorAll(".memory-card");
cards.ht    

let hasFlippedCard = false;
let firstCard, secondCard;
let lockBoard = false;
let allDiscovered=[]

function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;
  this.classList.add("flip");

  if (!hasFlippedCard) {
    hasFlippedCard = true;
    firstCard = this;
    return;
  }

  secondCard = this;

  checkForMatch();
}

function checkForMatch() {
  let isMatch = firstCard.dataset.framework === secondCard.dataset.framework;
  isMatch ? disableCards() : unflipCards();
}

function disableCards() {
  firstCard.removeEventListener("click", flipCard);
  secondCard.removeEventListener("click", flipCard);
  allDiscovered.push(firstCard.dataset.framework)
  if(allDiscovered.length>5){
    console.error("unfinished end")
  finishGame()
}
  resetBoard();
}

function unflipCards() {
  lockBoard = true;
  setTimeout(() => {
    firstCard.classList.remove("flip");
    secondCard.classList.remove("flip");
    resetBoard();

  }, 1500);
}
function resetBoard() {
  [hasFlippedCard, lockBoard] = [false, false];
  [firstCard, secondCard] = [null, null];
}
function finishGame(){
    document.getElementById("telaVitoria").hidden=false


}
function resetGame(){

    cards.forEach((card) => card.addEventListener("click", flipCard));
    cards.forEach((card)=>card.classList.remove("flip"))

    allDiscovered=[]
    shuffle()
    document.getElementById("telaVitoria").hidden=true

}

function shuffle() {
   cards.forEach(card => {
     let ramdomPos = Math.floor(Math.random() * 12);
     card.style.order = ramdomPos;
   });
 };

cards.forEach((card) => card.addEventListener("click", flipCard));
shuffle()