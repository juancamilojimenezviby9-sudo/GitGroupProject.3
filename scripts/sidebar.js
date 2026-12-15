const sidebarList = document.querySelector(".sidebar-list");

games.forEach((game) => {
const listItem = document.createElement("li");
const gameButton = document.createElement("button");
gameButton.textContent = game.title;
gameButton.classList.add("sidebar-button");
listItem.appendChild(gameButton);
sidebarList.appendChild(listItem);
});

