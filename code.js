let titles = ['Cute', 'Крем-брюле', 'Птенчик', 'Мой цветочек', 'Конфетти', 'Нежный', 'Лимончелло', 'Яркий']
let descs = ['Моно из нарциссов', 'Самый большой', 'Идеален по утрам', 'Эксклюзив', 'Милее милого', 'Букет для дома', 'Летнее утро', 'Идеальный осенний букет']
let urls = ['./imgs/flower1', './imgs/flower2', './imgs/flower3', './imgs/flower4', './imgs/flower5', './imgs/flower6', './imgs/flower7', './imgs/flower8']
let prices = [3450, 6500, 5480, 5300, 3250, 4100, 4300, 4200]

let mainContainer = document.getElementById('main')
let basket = document.getElementById('basket')
let logo = document.querySelector('.logo')
let cartContainer = document.querySelector('.cartContainer')
let cartButton = document.querySelector('.cartButton')

let basketClicked = false

basket.addEventListener('click', () => {
  if (!basketClicked){
    cartContainer.classList.remove('hidden')
    document.body.classList.add('noScroll')
    basketClicked = true
  }
})

logo.addEventListener('click', () => {
  if (basketClicked){
    cartContainer.classList.add('hidden')
    document.body.classList.remove('noScroll')
    basketClicked = false
  }
})

cartButton.addEventListener('click', () => {
  if (basketClicked){
    cartContainer.classList.add('hidden')
    document.body.classList.remove('noScroll')
    basketClicked = false
  }
})

for (let i = 0; i < titles.length; i++) {
  let card = document.createElement('div')
  card.classList.add('cardDiv')
  card.innerHTML =
  `
  <img src="${urls[i]}.png" class="cardImage">
  <p class="cardTitle">${titles[i]}</p>
  <p class="cardDesc">${descs[i]}</p>
  <p class="cardPrice">${prices[i]} руб.</p>
  `
  mainContainer.append(card)
}