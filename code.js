let titles = ['cute', 'крем-брюле', 'птенчик', 'ты мой цветочек', 'конфетти', 'нежный', 'лимончелло', 'яркий']
let descs = ['моно из нарциссов', 'самый большой', 'идеален по утрам', 'эксклюзив', 'милее милого', 'букет для дома', 'летнее утро', 'идеальный осенний букет']
let urls = ['./imgs/flower1', './imgs/flower2', './imgs/flower3', './imgs/flower4', './imgs/flower5', './imgs/flower6', './imgs/flower7', './imgs/flower8']
let prices = [3450, 6500, 5480, 5300, 3250, 4100, 4100, 4100]

let mainContainer = document.getElementById('main')

for (let i = 0; i < titles.length; i++) {
  let card = document.createElement('div')
  card.classList.add('cardDiv')
  card.innerHTML =
  `
  <img src="${urls[i]}.png" class="cardImage">
  <p class="cardTitle">${titles[i]}</p>
  <p class="cardDesc">${descs[i]}</p>
  <p class="cardPrice">${prices[i]}</p>
  `
  mainContainer.append(card)
}