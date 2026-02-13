document.addEventListener('DOMContentLoaded', () => {
  const screen1 = document.querySelector('.screen-1')
  const screen2 = document.querySelector('.screen-2')
  const screen3 = document.querySelector('.screen-3')
  const btnYes = document.querySelector('.btn-yes')
  const btnNo = document.querySelector('.btn-no')
  const backButtons = document.querySelectorAll('.btn-back')

  let noClickCount = 0
  const MAX_NO_CLICKS = 3

  // Кнопка "Нет" — первые три раза улетает, потом открывает экран 2
  btnNo.addEventListener('click', e => {
    e.preventDefault()

    if (noClickCount < MAX_NO_CLICKS) {
      btnNo.classList.add('fly-away')
      setTimeout(() => {
        btnNo.classList.remove('fly-away')
      }, 300)
      noClickCount++
    } else {
      screen1.classList.remove('active')
      screen2.classList.add('active')
    }
  })

  // Кнопка "Да" — сразу открывает экран 3 и сбрасывает счётчик
  btnYes.addEventListener('click', () => {
    screen1.classList.remove('active')
    screen3.classList.add('active')
    noClickCount = 0 // сброс, чтобы при возврате кнопка "Нет" снова убегала
  })

  // Все кнопки "Вернуться назад" ведут на первый экран и сбрасывают состояние
  backButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      screen2.classList.remove('active')
      screen3.classList.remove('active')
      screen1.classList.add('active')
      noClickCount = 0
      btnNo.classList.remove('fly-away') // убираем "улетание", если оно висело
    })
  })
})
