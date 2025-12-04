const hour = document.getElementById('hour')
const minute = document.getElementById('minute')
const second = document.getElementById('second')
const day = document.getElementById('day')

var monthName = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

const clock = setInterval(function time() {
    let today = new Date()
    let d = today.getDate()
    let m = today.getMonth()
    let y = today.getFullYear()
    let h = today.getHours()
    let min = today.getMinutes()
    let sec = today.getSeconds()

    // 1. FIXED: Used backticks (`) here
    day.innerText = `${d} ${monthName[m]} ${y}`

    // 2. IMPROVEMENT: Added "0" padding for single digits
    // This turns "9" into "09", which looks better on clocks
    hour.innerText = h < 10 ? '0' + h : h;
    minute.innerText = min < 10 ? '0' + min : min;
    second.innerText = sec < 10 ? '0' + sec : sec;
}, 1000) // Don't forget the 1000ms delay argument for setInterval