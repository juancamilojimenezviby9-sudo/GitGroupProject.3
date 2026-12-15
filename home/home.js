// Generate sidebar buttons dynamically
generateSidebarButtons(games);

// Select DOM elements and store default content
const homeContent = document.querySelector(".home-content");
const defaultContent = homeContent.innerHTML;
const sidebarButtons = document.querySelectorAll(".sidebar-button");

// Restore the default welcome content
function resetGameSummary() {
    homeContent.innerHTML = defaultContent;
}

// Display the selected game's summary
function displayGameSummary(game) {

// Limit the description to 150 characters
const shortDescription = game.description.slice(0, 150) + "...";
// Construct the game image path
const updatedImage = game.image.replace("images/", "").replace(".jpg", ".png");
const imagePath = `assets/games-images/${game.genre.toLowerCase()}-images/${updatedImage}`;

// Convert multiplayer status to readable text
let multiPlayerStatus;
    if (game.isMultiplayer){
        multiPlayerStatus = "Yes";
    } else {
        multiPlayerStatus = "No";
    }

// Determine the genre page link    
let genreLink;
    if(game.genre.toLowerCase() === "platformer") {
        genreLink = "./games-platformer/platform.html";
    } else if (game.genre.toLowerCase() === "shooter") {
        genreLink = "./games-shooter/shooter.html";
    } else {
        genreLink = "./games-puzzle/puzzle.html";
    }

    // Render the game summary
      homeContent.innerHTML = `<div class="game-summary">
                               <h2 class="game-summary-title">${game.title}</h2>
                               <div class="game-summary-content">
                               <img class="game-summary-image" src="${imagePath}" alt="${game.title}">
                               <div class="game-summary-details">
                                <p><strong>Release year:</strong> ${game.year}</p>
                                <p><strong>Multiplayer:</strong> ${multiPlayerStatus}</p>
                                <p><strong>Genre:</strong> <a href="${genreLink}">${game.genre}</a></p>
                                <p>${shortDescription}</p>
                               </div>
                               </div>
                               </div>`;

   
}

// Handle game selection and deselection
function handleGameSelection(button) {
    if (button.classList.contains("active")) {
      resetGameSummary();
      button.classList.remove("active");
    } else {
      const selectedGame = games.find((game) => game.title === button.textContent);
      displayGameSummary(selectedGame);

      // Ensure only one sidebar button is active
      sidebarButtons.forEach((btn) => {
        btn.classList.remove("active");
      });
        button.classList.add("active");
    }
}

// Attach click events to sidebar buttons
sidebarButtons.forEach((button) => {
      button.addEventListener("click", () => {
        handleGameSelection(button);
      });
});