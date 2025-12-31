let homeScore = 0
let home = document.getElementById("home")
let guestScore = 0
let guest = document.getElementById("guest")

function home1() {
  homeScore = homeScore + 1
  home.textContent = homeScore
}
function home2() {
  homeScore = homeScore + 2
  home.textContent = homeScore
}
function home3() {
  homeScore = homeScore + 3
  home.textContent = homeScore
}
function guest1() {
  guestScore = guestScore + 1
  guest.textContent = guestScore
}
function guest2() {
  guestScore = guestScore + 2
  guest.textContent = guestScore
}
function guest3() {
  guestScore = guestScore + 3
  guest.textContent = guestScore
}
function newGame() {
  guestScore = 0
  guest.textContent = 0
  homeScore = 0
  home.textContent = 0
} 