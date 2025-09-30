let titles = ['Cute', 'Крем-брюле', 'Птенчик', 'Мой цветочек', 'Конфетти', 'Нежный', 'Лимончелло', 'Яркий']
let descs = ['Моно из нарциссов', 'Самый большой', 'Идеален по утрам', 'Эксклюзив', 'Милее милого', 'Букет для дома', 'Летнее утро', 'Идеальный осенний букет']
let urls = ['./imgs/flower1', './imgs/flower2', './imgs/flower3', './imgs/flower4', './imgs/flower5', './imgs/flower6', './imgs/flower7', './imgs/flower8']
let prices = [3450, 6500, 5480, 5300, 3250, 4100, 4300, 4200]
let amounts = [0, 0, 0, 0, 0, 0, 0, 0]
let totalCount = 0

let mainContainer = document.getElementById('main')
let basket = document.getElementById('basket')
let logo = document.querySelector('.logo')
let cartContainer = document.querySelector('.cartContainer')
let cartButton = document.querySelector('.cartButton')
let cartText = document.querySelector('.cartDefaultText')
let cartItemsContainer = document.querySelector('.cartItemsContainer')
let rightDiv = document.querySelector('.rightDiv')
let zakazButton = document.querySelector('.zakazButton')
let zakazForm = document.querySelector('.zakazForm')
let blackBox = document.querySelector('.blackBox')

let basketClicked = false

function loadFromLocalStorage() {
  const savedAmounts = localStorage.getItem('flowerAmounts')
  const savedTotal = localStorage.getItem('flowerTotalCount')
  
  if (savedAmounts) {
    amounts = JSON.parse(savedAmounts)
  }
  if (savedTotal) {
    totalCount = parseInt(savedTotal)
  }
}

function saveToLocalStorage() {
  localStorage.setItem('flowerAmounts', JSON.stringify(amounts))
  localStorage.setItem('flowerTotalCount', totalCount.toString())
}

loadFromLocalStorage()

function createCartItem(index) {
  const cartItem = document.createElement('div')
  cartItem.classList.add('cartItem')
  
  cartItem.innerHTML = `
    <div class="cartItemInfo">
      <p class="cartItemTitle">${titles[index]}</p>
      <p class="cartItemPrice">${prices[index]} руб.</p>
    </div>
    <div class="cartItemControls">
      <button class="quantityBtn minusBtn">-</button>
      <span class="quantityDisplay">${amounts[index]}</span>
      <button class="quantityBtn plusBtn">+</button>
      <button class="deleteBtn">Удалить</button>
    </div>
  `
  
  return cartItem
}

function updateCartDisplay() {
  cartItemsContainer.innerHTML = ''

  for (let i = 0; i < amounts.length; i++) {
    if (amounts[i] > 0) {
      const cartItem = createCartItem(i)
      
      cartItemsContainer.appendChild(cartItem)
      
      const minusBtn = cartItem.querySelector('.minusBtn')
      const plusBtn = cartItem.querySelector('.plusBtn')
      const deleteBtn = cartItem.querySelector('.deleteBtn')
      const quantityDisplay = cartItem.querySelector('.quantityDisplay')
      
      minusBtn.addEventListener('click', () => {
        if (amounts[i] > 1) {
          amounts[i]--
          totalCount -= prices[i]
          quantityDisplay.textContent = amounts[i]
          updateTotalDisplay()
          saveToLocalStorage()
        }
      })
      
      plusBtn.addEventListener('click', () => {
        amounts[i]++
        totalCount += prices[i]
        quantityDisplay.textContent = amounts[i]
        updateTotalDisplay()
        saveToLocalStorage()
      })
      
      deleteBtn.addEventListener('click', () => {
        totalCount -= prices[i] * amounts[i]
        amounts[i] = 0
        cartItem.remove()
        updateTotalDisplay()
        saveToLocalStorage()
        
        let cardButton = document.getElementById(`cardButton${i}`)
        if (cardButton) {
          cardButton.innerHTML = `${prices[i]} руб.`
        }

        checkEmptyCart()
      })
    }
  }
  
  if (totalCount === 0) {
    cartContainer.classList.add('cartContainerDefault')
    cartContainer.classList.remove('cartContainerActive')
    cartText.classList.remove('hidden')
    cartButton.classList.remove('hidden')
    cartItemsContainer.classList.add('hidden')
    rightDiv.classList.add('hidden')
  } else {
    cartContainer.classList.remove('cartContainerDefault')
    cartContainer.classList.add('cartContainerActive')
    cartText.classList.add('hidden')
    cartButton.classList.add('hidden')
    cartItemsContainer.classList.remove('hidden')
    rightDiv.classList.remove('hidden')
  }
  
  updateTotalDisplay()
}

function updateTotalDisplay() {
  const totalElement = document.querySelector('.cartTotal')
  totalElement.textContent = `Итого: ${totalCount} руб.`
}

function checkEmptyCart() {  
  if (totalCount === 0) {
    cartContainer.classList.add('cartContainerDefault')
    cartContainer.classList.remove('cartContainerActive')
    cartText.classList.remove('hidden')
    cartButton.classList.remove('hidden')
    cartItemsContainer.classList.add('hidden')
    rightDiv.classList.add('hidden')
  }
}

basket.addEventListener('click', () => {
  if (!basketClicked){
    cartContainer.classList.remove('hidden')
    document.body.classList.add('noScroll')
    if (cartText.innerHTML === 'Заказ успешно создан!') {
      cartText.innerHTML = 'Вы ничего не выбрали'
    }
    updateCartDisplay()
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

zakazButton.addEventListener('click', () => {
  zakazForm.classList.remove('hidden')
  blackBox.classList.remove('hidden')
})

blackBox.addEventListener('click', () => {
  zakazForm.classList.add('hidden')
  blackBox.classList.add('hidden')
})

zakazForm.addEventListener('submit', function(event) {
  event.preventDefault()
  for (let i = 0; i < amounts.length; i++) {
    let cardButton = document.getElementById(`cardButton${i}`)
    if (cardButton) {
      cardButton.innerHTML = `${prices[i]} руб.`
    }
  }  
  amounts = [0, 0, 0, 0, 0, 0, 0, 0]
  totalCount = 0
  zakazForm.classList.add('hidden')
  blackBox.classList.add('hidden')
  checkEmptyCart()
  cartText.innerHTML = 'Заказ успешно создан!'
})

for (let i = 0; i < titles.length; i++) {
  let card = document.createElement('div')
  card.classList.add('cardDiv')
  card.innerHTML =
  `
  <img src="${urls[i]}.png" class="cardImage">
  <p class="cardTitle">${titles[i]}</p>
  <p class="cardDesc">${descs[i]}</p>
  <p id="cardButton${i}" class="cardPrice">${prices[i]} руб.</p>
  `
  mainContainer.append(card)

  let cardButton = document.getElementById(`cardButton${i}`)

  let buttonClicked = false
  
  cardButton.addEventListener('click', () => {
    if (buttonClicked === false) {
      amounts[i] += 1
      cardButton.innerHTML = `Товар в корзине`
      totalCount += prices[i]
    }
  })
}