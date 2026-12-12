
const title = document.querySelector("#shooter-title")
const preview = document.querySelector(`#preview`)
const description = document.querySelector(`p#description`)
const genre_links = document.querySelector(`#genre-links`)
const gameYear = document.querySelector(`#game-year`)

function getItemById (data, id) {
    if (description.innerText !== "9 Games") {
        resetGame()
        return
    }
    const value = data.find (i => i.id === id)
    description.innerText = value.description
    title.innerText = value.title
    gameYear.innerText = value.year
    preview.src = `./shooter-images/${value.image.replace(".jpg", ".png")}`
    
    return value 
}

function resetGame () {
    description.innerText = "9 Games"
    title.innerText = "Welcome to Game Zone"
    gameYear.innerText = "3 Genres"
    preview.src = ""
}