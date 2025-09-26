let board;
let playerX = "X";
let playerO = "O";
let currPlayer = playerX;
let gameOver = false;

window.onload = function () {
     
  setGame();
};
function setGame() {
    board = [
        [" ", " ", " "],
        [" ", " ", " "],
        [" ", " ", " "],
    ];
    currPlayer = playerX;
   gameOver = false;
     document.getElementById("board").innerHTML = ""; 
  for (let row = 0; row < 3; row++) {
    for (let column = 0; column < 3; column++) {
      let tile = document.createElement("div");
      tile.id = row.toString() + "-" + column.toString();
      tile.classList.add("tile");      
      if (row == 0 || row == 1) {
        tile.classList.add("horizontal-line");
      }
      if (column == 0 || column == 1) {
        tile.classList.add("vertical-line");
      }
      tile.addEventListener("click", setTile);
      document.getElementById("board").append(tile);
    }
  }
}

function setTile() {
     if(gameOver){
        return 
    }
  let coords = this.id.split("-");
  let row = Number(coords[0]);
  
  let column = Number(coords[1]);
  if (board[row][column] != " ") {
    return;
  }
  board[row][column]=currPlayer
  this.innerText = currPlayer;
  if (checkWinner()) {
    winWindow(currPlayer);
    gameOver = true;
    return;
  }
  if (currPlayer == playerX) {
      currPlayer = playerO;
    } else {
        currPlayer = playerX;
    }
    console.log(this);
  checkWinner();
}

function checkWinner() {
    if(gameOver){
        return
    }
  //horizontal
  for (let row = 0; row < 3; row++) {
    if (
      board[row][0] == board[row][1] &&
      board[row][1] == board[row][2] &&
      board[row][0] != " "
    ) {
        console.log('asd');
        
      for (let i = 0; i < 3; i++) {

        let tile = document.getElementById(row.toString() + "-" + i.toString());
        tile.classList.add("winner");
      }
      return true;
    }
}
//vertical
for(let column=0;column<3;column++){
    if(board[0][column]==board[1][column] && board[1][column]==board[2][column] && board[0][column]!=' '){
        for(let i=0;i<3;i++){
            
            let tile=document.getElementById(i.toString()+'-'+column.toString())
            tile.classList.add('winner')
        }
        return true;
    }
} //diagonally
if (
    board[0][0] === board[1][1] &&
    board[1][1] == board[2][2] &&
    board[0][0] != " "
) {
    for (let i = 0; i < 3; i++) {
        let tile = document.getElementById(i.toString() + "-" + i.toString());
        tile.classList.add("winner");
    }
    
    return true;
}
//   antidiagonaly
  if (
    board[0][2] === board[1][1] &&
    board[1][1] == board[2][0] &&
    board[0][2] != " "
) {
    let tile = document.getElementById("0-2");
    tile.classList.add("winner");
    tile = document.getElementById("1-1");
    tile.classList.add("winner");
    tile = document.getElementById("2-0");
    tile.classList.add("winner");
    return true;
  }
  return false
}

function winWindow(winner){
    let win=document.createElement('div')
    win.classList.add('winnerWindow')
    win.innerHTML=`
    <h2>${winner} Wins</h2>
    <button onClick="setGame()">Play Again</button>
    `
    document.getElementById('board').append(win)
    
}