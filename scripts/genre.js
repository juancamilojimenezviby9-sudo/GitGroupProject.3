const genreList = document.querySelector(".sidebar-list");
const currentGenre = genreList.dataset.genre;
const genreGames = games.filter((game) => game.genre === currentGenre);

const mainContent = document.querySelector(".main-content");

const genreDescriptions = {
  // Welcome descriptions for each game genre
  platformer:
    "Here, you'll find a curated selection of classic and modern platformer games that have defined the genre. Explore the adventures of iconic characters, navigate challenging levels, and relive the nostalgia of pixel-perfect gameplay.\n Click on any game in the sidebar to learn more about it! ",
  shooter:
    "Welcome to our shooter games page! Here, you can explore three classic arcade shooter games Space invadiors, Galaga and Asteroid. \nClick on any game in the sidebar to learn more about it!",
  puzzle:
    "Welcome to our puzzle games page! Here, you can explore three classic and entertaining puzzle games Lemmings, Tetris and puzzle bobble.\n Click on any game in the sidebar to learn more about it!",
};

genreGames.forEach((game) => {
  const li = document.createElement("li");
  const button = document.createElement("button");
  button.classList.add("sidebar-button");
  button.textContent = game.title;

  li.appendChild(button);
  genreList.appendChild(li);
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
  const imageBox = document.createElement("div");
  imageBox.classList.add("game-image");
  const infoBox = document.createElement("div");
  infoBox.classList.add("game-info");
  const image = document.createElement("img");
  image.src = `../assets/games-images/${currentGenre}-images/${game.id}.png`;
  image.alt = game.title;
  imageBox.appendChild(image);
  gameDetails.appendChild(imageBox);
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

  /*Welcome container*/
  const welcomeContainer = document.createElement("div");
  welcomeContainer.classList.add("genre-welcome-container");

  /* Welcome heading */
  const genreTitle =
    currentGenre.charAt(0).toUpperCase() + currentGenre.slice(1);
  const heading = document.createElement("h2");
  heading.textContent = `Welcome to ${genreTitle} Games!`;
  welcomeContainer.appendChild(heading);

  /*Introduction paragraph*/
  const introParagraph = document.createElement("p");
  introParagraph.textContent = genreDescriptions[currentGenre];
  welcomeContainer.appendChild(introParagraph);

  /*Images container*/
  const imageContainer = document.createElement("div");
  imageContainer.classList.add("genre-welcome-images-container");

  /*Generate game images dynamically*/
  genreGames.forEach((game) => {
    const welcomeImage = document.createElement("img");
    welcomeImage.src = `../assets/games-images/${currentGenre}-images/${game.id}.png`;
    welcomeImage.alt = game.title;
    welcomeImage.classList.add("genre-welcome-image");
    imageContainer.appendChild(welcomeImage);
  });

  welcomeContainer.appendChild(imageContainer);
  mainContent.appendChild(welcomeContainer);
}
displayWelcome();
