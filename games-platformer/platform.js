const platformerGames = games.filter((game) => game.genre === "platformer");

const platformerList = document.querySelector(".sidebar-list");
const mainContent = document.querySelector(".main-content");

platformerGames.forEach((game) => {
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
  const imageBox = document.createElement("div");
  imageBox.classList.add("game-image");
  const infoBox = document.createElement("div");
  infoBox.classList.add("game-info");
  const image = document.createElement("img");
  image.src = `../assets/games-images/platformer-images/${game.id}.png`;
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
    } else {
      description.textContent = game.description.slice(0, 150) + "...";
      readMoreButton.textContent = "Read More";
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
