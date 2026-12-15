// still to be added: const button = document.querySelectorAll(".sidebar-button")
const title = document.querySelector("#shooter-title")
const preview = document.querySelector(`#preview`)
const welcomeImage = document.querySelector("#welcome-image")
const description = document.querySelector(`p#description`)
// still to be added:const genre_links = document.querySelector(`#genre-links`)
const gameYear = document.querySelector(`#game-year`)
const developer = document.querySelector(`#developer`)
const consolePlatform = document.querySelector(`#console-platform`)
const hasHighscores = document.querySelector(`#highscore`)



function getItemById(data, id) {
const value = data.find(i => i.id === id)

    if (!value) return

     if (title.innerText === value.title) {
        resetGame()
        return
    }

preview.style.display = "block"
welcomeImage.style.display = "none"
description.innerText = value.description
consolePlatform.innerText = value.platforms
hasHighscores.innerHTML = value.highscores.map(score => `
    <p>${score.player}: ${score.score}</p>`).join("")
title.innerText = value.title
developer.innerText = value.developer
gameYear.innerText = value.year
preview.src = `../assets/games-images/shooter-images/${value.image.replace(".jpg", ".png").replace("images/", "")}`

return value 
}

function resetGame() {
    consolePlatform.innerText = "Discover the world of classic arcade games."
    preview.style.display = "none"
    welcomeImage.style.display = "block"
    description.innerText = "9 Games"
    title.innerText = "Welcome to Game Zone"
    hasHighscores.innerText = "Select a game from the sidebar to start exploring!"
    gameYear.innerText = "3 Genres"
    preview.src = ""
}