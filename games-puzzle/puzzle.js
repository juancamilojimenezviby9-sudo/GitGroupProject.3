const gameInfo = document.querySelector(".main-container")
const gameImageContainer = document.querySelector(".game-image-container")
const gameTitle = document.querySelector(".game-title")
const gameText = document.querySelector(".game-text")


const bobbleGame = document.createElement("img")
bobbleGame.src = `../assets/games-images/puzzle-images/puzzle-bobble.png`
bobbleGame.style.display = "none"
gameImageContainer.appendChild(bobbleGame)



const lemmingsGame = document.createElement("img")
lemmingsGame.src = `../assets/games-images/puzzle-images/lemmings.png`
lemmingsGame.style.display = "none"
gameImageContainer.appendChild(lemmingsGame)

/*const lemmingsGameTextContent = document.createElement("p")
lemmingsGameTextContent.style.display = "none"
lemmingsGameTextContent.textContent = "Lemmings is a puzzle game where players guide a group of small creatures called Lemmings through various obstacles to reach an exit. The goal is to assign different skills to the Lemmings, such as digging, building, or blocking, to help them navigate the terrain and avoid hazards. Players must carefully plan their actions to ensure that as many Lemmings as possible survive and reach safety."
gameInfo.appendChild(lemmingsGameTextContent)*/

const tetrisGame = document.createElement("img")
tetrisGame.src = `../assets/games-images/puzzle-images/tetris.png`
tetrisGame.style.display = "none"
gameImageContainer.appendChild(tetrisGame)

/*const tetrisGameTextContent = document.createElement("p")
tetrisGameTextContent.style.display = "none"
tetrisGameTextContent.textContent = "Tetris is a classic puzzle game where players manipulate falling tetrominoes to create complete lines on the game board. The goal is to strategically rotate and position the shapes to fill horizontal rows without gaps. When a row is completed, it disappears, earning points for the player. As the game progresses, the speed of falling pieces increases, challenging players to think quickly and plan ahead."
gameInfo.appendChild(tetrisGameTextContent)*/

const GameTextContent = document.createElement("p")
GameTextContent.textContent = ""
gameText.appendChild(GameTextContent)

  const bobbleButton = document.querySelector("#bubbleBtn")
  bobbleButton.addEventListener("click", () => {
  bobbleGame.style.display = bobbleGame.style.display === 'none' ? 'block' : 'none'

  if (bobbleGame.style.display === 'block') {
    lemmingsGame.style.display = 'none'
    tetrisGame.style.display = 'none'
   GameTextContent.textContent = " It is a spin-off of the 1986 arcade game Bubble Bobble, featuring characters and themes from that game. " + 
   "Its characteristically cute Japanese animation and music, along with its play mechanics and level designs, made it successful as an arcade title and spawned several sequels and ports to home systems."
    gameTitle.textContent = ""
    } else if (bobbleGame.style.display === 'none') {
    gameTitle.textContent = "welcome to puzzle games"
   GameTextContent.textContent = ""
  }
    })

  const lemmingsButton = document.querySelector("#lemmingsBtn")
  lemmingsButton.addEventListener("click", () => {
  lemmingsGame.style.display = lemmingsGame.style.display === 'none' ? 'block' : 'none'
  

  if (lemmingsGame.style.display === 'block') {
    bobbleGame.style.display = 'none'
    tetrisGame.style.display = 'none'
    GameTextContent.textContent = "Lemmings is a 1991 puzzle and strategy video game developed by DMA Design and published by Psygnosis for the Amiga. It was later ported to numerous other platforms. " + 
    "The game was programmed by Russell Kay, Mike Dailly and David Jones, and was inspired by a simple animation that Dailly created while experimenting with Deluxe Paint."
    gameTitle.textContent = ""
  } else if (lemmingsGame.style.display === 'none') {
    gameTitle.textContent = "welcome to puzzle games"
    GameTextContent.textContent = ""
  }
    })

  const tetrisButton = document.querySelector("#tetrisBtn")
  tetrisButton.addEventListener("click", () => {
  tetrisGame.style.display = tetrisGame.style.display === 'none' ? 'block' : 'none'

  if (tetrisGame.style.display === 'block') {
    bobbleGame.style.display = 'none'
    lemmingsGame.style.display = 'none'
    GameTextContent.textContent = "Tetris is a puzzle video game created by Alexey Pajitnov, a Soviet software engineer, in the mid-1980s. In Tetris, falling pieces made up of four connected blocks, known as tetrominoes, " + 
    "must be arranged into a stack. Once a horizontal line of the playfield is filled with blocks, the line disappears, granting points and clearing space. The objective is to score as many points as possible while keeping the stack from reaching the top, at which point the game ends. Approximately 220 versions of Tetris have been released across at least 70 platforms."
    gameTitle.textContent = ""
  }else if (tetrisGame.style.display === 'none') {
    gameTitle.textContent = "welcome to puzzle games"
    GameTextContent.textContent = ""
  }

    })

    