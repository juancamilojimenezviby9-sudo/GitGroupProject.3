const gameGenres = games.filter((game) => game.genre === "puzzle");
const mainContent = document.querySelector(".main-content");

gameGenres.forEach((game) => {
  const platformerList = document.querySelector(".sidebar-list");
  const li = document.createElement("li");
  const button = document.createElement("button");
  button.classList.add("sidebar-button");
  button.textContent = game.title;

  li.appendChild(button);
  platformerList.appendChild(li);
  button.addEventListener("click", () => {
    const isActive = button.classList.contains("active");
    if (!isActive) {
      // Remove active class from all buttons
      document.querySelectorAll(".sidebar-button").forEach((btn) => {
        btn.classList.remove("active");
      });
      // Add active class to clicked button
      button.classList.add("active");
      displayGame(game);
    } else {
      button.classList.remove("active");
      displayWelcome();
    }
  });
});
function displayGame(game) {
  mainContent.innerHTML = ""; // It will clear previous content
  // Will generate image and game information here
  const gameDetails = document.createElement("div");
  gameDetails.classList.add("game-details");
  const imageContainer = document.createElement("div");
  imageContainer.classList.add("game-image");
  const infoBox = document.createElement("div");
  infoBox.classList.add("game-info");
  const image = document.createElement("img");
  image.src = `../assets/games-images/puzzle-images/${game.id}.png`;
  image.alt = game.title;
  imageContainer.appendChild(image);
  gameDetails.appendChild(imageContainer);
  const title = document.createElement("h2");
  title.textContent = game.title;
  infoBox.appendChild(title);
  const year = document.createElement("p");
  year.textContent = `Released: ${game.year}`;
  infoBox.appendChild(year);
  const description = document.createElement("p");
  description.textContent = game.description.slice(0, 150) + "...";
  infoBox.appendChild(description);
  gameDetails.appendChild(infoBox);
  mainContent.appendChild(gameDetails);

  /*Multiplayer information*/
  const multiplayer = document.createElement("p");
  multiplayer.textContent = `Multiplayer: ${game.isMultiplayer ? "Yes" : "No"}`;
  multiplayer.classList.add("multiplayer");
  infoBox.appendChild(multiplayer);

  /*Additional information section*/

  const additionalInfo = document.createElement("div");
  additionalInfo.classList.add("additional-info");
  additionalInfo.hidden = true;
  infoBox.appendChild(additionalInfo);

  /*Additional information developer*/
  const developerInfo = document.createElement("p");
  developerInfo.textContent = `Developer: ${game.developer}`;
  additionalInfo.appendChild(developerInfo);

  /*Additional information platforms*/
  const platformInfo = document.createElement("p");
  platformInfo.textContent = `Platforms: ${game.platforms.join(", ")}`;
  additionalInfo.appendChild(platformInfo);

  /*Additional information max players*/
  const maxPlayersInfo = document.createElement("p");
  maxPlayersInfo.textContent = `Max Players: ${game.maxPlayers === 1 ? "Single Player" : game.maxPlayers}`;
  additionalInfo.appendChild(maxPlayersInfo);

  /*Additional information high score*/
  /* High Score information */

  // 1. Sort the scores
  const sortedScores = [...game.highscores].sort((a, b) => b.score - a.score);

  // 2. Create the paragraph
  const highScore = document.createElement("p");

  // 3. Check if highscores exist
  if (sortedScores.length > 0) {
    // Assign highest score and player to textContent
    highScore.textContent = `High Score: ${sortedScores[0].score} by ${sortedScores[0].player}`;
  } else {
    // Assign "No highscores yet" to textContent
    highScore.textContent = "High Score: No highscores yet";
  }
  additionalInfo.appendChild(highScore);

  // 4. Append the paragraph
  additionalInfo.appendChild(highScore);
  /*Additional information sequel*/
  const sequelInfo = document.createElement("p");
  sequelInfo.textContent = `Sequel: ${game.sequel ? game.sequel : "N/A"}`;
  additionalInfo.appendChild(sequelInfo);

  /*Read More button*/
  const readMoreButton = document.createElement("button");
  readMoreButton.textContent = "Read More";
  readMoreButton.classList.add("read-more-button");
  infoBox.appendChild(readMoreButton);
  let isExpanded = false;
  /*Event listener for Read More button to expand description using read more and collapse description using see less*/
  readMoreButton.addEventListener("click", () => {
    isExpanded = !isExpanded;
    if (isExpanded) {
      description.textContent = game.description;
      readMoreButton.textContent = "See Less";
      additionalInfo.hidden = false;
    } else {
      description.textContent = game.description.slice(0, 150) + "...";
      readMoreButton.textContent = "Read More";
      additionalInfo.hidden = true;
    }
  });
}

function displayWelcome() {
  mainContent.innerHTML = "";
  // Clear previous content
  // Generate welcome heading and paragraph
  const heading = document.createElement("h2");
  heading.textContent = "Welcome to Platformer Games!";
  mainContent.appendChild(heading);
}
displayWelcome();




/*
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


const tetrisGame = document.createElement("img")
tetrisGame.src = `../assets/games-images/puzzle-images/tetris.png`
tetrisGame.style.display = "none"
gameImageContainer.appendChild(tetrisGame)


const GameTextContent = document.createElement("p")
GameTextContent.textContent = ""
gameText.appendChild(GameTextContent)

  const bobbleButton = document.querySelector("#bubbleBtn")
  bobbleButton.addEventListener("click", () => {
  bobbleGame.style.display = bobbleGame.style.display === 'none' ? 'block' : 'none'

  if (bobbleGame.style.display === "block") {
    lemmingsGame.style.display = "none"
    tetrisGame.style.display = "none"
    readMoreButton.style.display = "block"
   GameTextContent.textContent = " It is a spin-off of the 1986 arcade game Bubble Bobble, featuring characters and themes from that game. " + 
   "Its characteristically cute Japanese animation and music, along with its play mechanics and level designs, made it successful as an arcade title and spawned several sequels and ports to home systems."
    gameTitle.textContent = ""
    } else if (bobbleGame.style.display === "none") {
    gameTitle.textContent = "welcome to puzzle games"
   GameTextContent.textContent = ""
   readMoreButton.style.display = "none"
  }
    })

  const lemmingsButton = document.querySelector("#lemmingsBtn")
  lemmingsButton.addEventListener("click", () => {
  lemmingsGame.style.display = lemmingsGame.style.display === 'none' ? 'block' : 'none'
  

  if (lemmingsGame.style.display === "block") {
    bobbleGame.style.display = "none"
    tetrisGame.style.display = "none"
    readMoreButton.style.display = "block"
    GameTextContent.textContent = "Lemmings is a 1991 puzzle and strategy video game developed by DMA Design and published by Psygnosis for the Amiga. It was later ported to numerous other platforms. " + 
    "The game was programmed by Russell Kay, Mike Dailly and David Jones, and was inspired by a simple animation that Dailly created while experimenting with Deluxe Paint."
    gameTitle.textContent = ""
  } else if (lemmingsGame.style.display === "none") {
    gameTitle.textContent = "welcome to puzzle games"
    GameTextContent.textContent = ""
    readMoreButton.style.display = "none"
  }
    })

  const tetrisButton = document.querySelector("#tetrisBtn")
  tetrisButton.addEventListener("click", () => {
  tetrisGame.style.display = tetrisGame.style.display === 'none' ? 'block' : 'none'

  if (tetrisGame.style.display === "block") {
    bobbleGame.style.display = "none"
    lemmingsGame.style.display = "none"
    readMoreButton.style.display = "block"
    GameTextContent.textContent = "Tetris is a puzzle video game created by Alexey Pajitnov, a Soviet software engineer, in the mid-1980s. In Tetris, falling pieces made up of four connected blocks, known as tetrominoes, " + 
    "must be arranged into a stack. Once a horizontal line of the playfield is filled with blocks, the line disappears, granting points and clearing space. The objective is to score as many points as possible while keeping the stack from reaching the top, at which point the game ends. Approximately 220 versions of Tetris have been released across at least 70 platforms."
    gameTitle.textContent = ""
  }else if (tetrisGame.style.display === "none") {
    gameTitle.textContent = "welcome to puzzle games"
    GameTextContent.textContent = ""
    readMoreButton.style.display = "none"
  }

    })

    const readMoreButton = document.createElement("button");
  readMoreButton.textContent = "Read More";
  readMoreButton.style.display = "none"
  readMoreButton.classList.add("read-more-button");
  gameText.appendChild(readMoreButton);
  let isExpanded = false;
  //Event listener for Read More button to expand description using read more and collapse description using see less
  readMoreButton.addEventListener("click", () => {
    isExpanded = !isExpanded;
    if (isExpanded) {
      description.textContent = game.description;
      readMoreButton.textContent = "See Less";
      additionalInfo.hidden = false;
    } else {
      description.textContent = game.description.slice(0, 150) + "...";
      readMoreButton.textContent = "Read More";
      additionalInfo.hidden = true;
    }
  });
*/