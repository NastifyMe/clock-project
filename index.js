const start = document.querySelector('.start')
const stop = document.querySelector('.stop')
const again = document.querySelector('.again')
const hour = document.querySelector('.hour')
const minute = document.querySelector('.minute')
const second = document.querySelector('.second')

let timer

let minuteDeg = 0
let secondDeg = 0
let hourDeg = 0

function updateClock() {
    hourDeg += 30 / 3600    
    minuteDeg += 0.1    
    secondDeg += 6

    if (hourDeg >= 360){
        hourDeg -= 360
    } 
    if (secondDeg >= 360){
        secondDeg -= 360
    } 
    if (minuteDeg >= 360){
        minuteDeg -= 360
    } 

    hour.style.transform = `translate(-50%, -100%) rotate(${hourDeg}deg)`
    minute.style.transform = `translate(-50%, -100%) rotate(${minuteDeg}deg)`
    second.style.transform = `translate(-50%, -100%) rotate(${secondDeg}deg)`
}

start.addEventListener('click', () => {
    clearInterval(timer)
    timer = setInterval(updateClock, 1000)
})


stop.addEventListener('click', () => {
    clearInterval(timer)
})

again.addEventListener('click', () => {
    hour.style.transform = `translate(-50%, -100%) rotate(0deg)`
    minute.style.transform = `translate(-50%, -100%) rotate(0deg)`
    second.style.transform = `translate(-50%, -100%) rotate(0deg)`

    minuteDeg = 0
    secondDeg = 0
    hourDeg = 0
})


