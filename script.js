// Başlangıç
function startGame() {
  document.getElementById("start").style.display = "none";
  document.getElementById("level1").style.display = "block";
}

// Level geçişleri
function nextLevel(level) {
  if(level === 1){
    alert("Başarım Açıldı: Story Mode Unlocked");
    document.getElementById("level1").style.display = "none";
    document.getElementById("level2").style.display = "block";
  }
  else if(level === 2){
    alert("Başarım Açıldı: Buse Uzmanı");
    document.getElementById("level2").style.display = "none";
    createPuzzle();
    document.getElementById("level3").style.display = "block";
  }
}

// -------------- PUZZLE ----------------
let puzzleOrder = [];
let currentOrder = [];

function createPuzzle() {
  const container = document.getElementById("puzzle-container");
  container.innerHTML = "";
  
  const size = 3; // 3x3 puzzle
  puzzleOrder = [];
  currentOrder = [];
  
  for (let i = 0; i < size*size; i++) {
    puzzleOrder.push(i);
    currentOrder.push(i);
  }
  
  currentOrder.sort(() => Math.random() - 0.5); // karıştır
  
  for (let i = 0; i < currentOrder.length; i++) {
    let piece = document.createElement("div");
    piece.className = "puzzle-piece";
    piece.style.backgroundImage = "url('images/puzzlephoto.png')"; // puzzle fotoğrafın
    piece.style.backgroundPosition = `-${(currentOrder[i]%size)*100}px -${Math.floor(currentOrder[i]/size)*100}px`;
    piece.setAttribute("data-index", currentOrder[i]);
    
    piece.addEventListener("click", () => {
      movePiece(i);
    });
    
    container.appendChild(piece);
  }
}

function movePiece(index) {
  // basit swap mantığı
  if(index < currentOrder.length - 1){
    [currentOrder[index], currentOrder[index+1]] = [currentOrder[index+1], currentOrder[index]];
    createPuzzle();
  }
}

function checkPuzzle() {
  let correct = true;
  for(let i=0; i<currentOrder.length; i++){
    if(currentOrder[i] !== puzzleOrder[i]){
      correct = false;
      break;
    }
  }
  if(correct){
    alert("Tebrikler! Puzzle tamamlandı!");
    document.getElementById("level3").style.display="none";
    document.getElementById("final").style.display="block";
  } else {
    alert("Hala tamamlamadın! Devam et.");
  }
}