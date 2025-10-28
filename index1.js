 const boxes = document.querySelectorAll(".box");
    const resett = document.getElementById("reset");
    const newGameBtn = document.getElementById("newGame");
    const jit = document.querySelector("#jitfix");
    const head = document.querySelector(".head");
    let song = new Audio("game.mp3");

    let turnO = false;
    let gameActive = true;

    const checkWin = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    const showWinner = (winner) => {
      jit.textContent = `🎉Congratulations! The winner is ${winner}`;
      head.classList.remove("hide");
      document.getElementById("img").style.display = "block";
      gameActive = false;
    };

    const highlightWinningLine = (pattern) => {
      pattern.forEach(index => {
        boxes[index].classList.add("winner-line");
      });
    };

    const checkGame = () => {
      let isDraw = true;
      for (let pattern of checkWin) {
        let pos1Val = boxes[pattern[0]].textContent;
        let pos2Val = boxes[pattern[1]].textContent;
        let pos3Val = boxes[pattern[2]].textContent;

        if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
          if (pos1Val === pos2Val && pos2Val === pos3Val) {
            showWinner(pos1Val);
            highlightWinningLine(pattern);
            return;
                     }
        }
      }

      for (let box of boxes) {
        if (box.textContent === "") {
          isDraw = false;
          break;
        }
      }

      if (isDraw) {
        jit.textContent = "😒It's a draw!";
        head.classList.remove("hide");
        gameActive = false;
      }
    };

    boxes.forEach(box => {
      box.addEventListener("click", () => {
        if (box.textContent === "" && gameActive) {
          box.textContent = turnO ? "O" : "X";
          turnO = !turnO;
          checkGame();
          song.play();
        }
      });
    });

    const resetGame = () => {
      turnO = false;
      gameActive = true;
      for (let box of boxes) {
        box.textContent = "";
        box.classList.remove("winner-line");
      }
      head.classList.add("hide");
      document.getElementById("img").style.display = "none";
    };

    resett.addEventListener("click", resetGame);
    newGameBtn.addEventListener("click", resetGame);