// Select the sidebar list element
const sidebarList = document.querySelector(".sidebar-list");

// Generate sidebar buttons dynamically from the provided game list
function generateSidebarButtons(gameList) {
    gameList.forEach((game) => {
        const listItem = document.createElement("li");
        const gameButton = document.createElement("button");
        
        gameButton.textContent = game.title;
        gameButton.classList.add("sidebar-button");
        
        listItem.appendChild(gameButton);
        sidebarList.appendChild(listItem);
    });
}


