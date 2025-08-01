let tabIndicator = document.querySelector(".tabIndicator")
let button1 = document.querySelector('.tabBtn1')
let button2 = document.querySelector('.tabBtn2')
let tabswitcher = document.querySelector('tabSwitcher')
let LoginContainer = document.querySelector('.loginContainer')
let signUpContainer = document.querySelector('.registrationContainer')
let container = document.querySelector('.container')
let register = document.querySelector('.accountCreated')

button1.addEventListener("click", function(){
tabIndicator.style.transform = "translateX(0%)";
tabIndicator.classList.add("signIn")
LoginContainer.style.transform = "translateX(0%)"
LoginContainer.classList.add("trans")
signUpContainer.style.transform = "translateX(0%)"
signUpContainer.classList.add("Enable")
container.style.height = "600px"
});

button2.addEventListener("click", function(){
tabIndicator.style.transform = "translateX(100%)";
tabIndicator.classList.add("signUp")
LoginContainer.style.transform = "translateX(200%)"
LoginContainer.classList.add("trans")
signUpContainer.style.transform = "translateX(-270%)"
signUpContainer.classList.add("Enable")
container.style.height = "700px"
});

register.addEventListener("click", function(){
tabIndicator.style.transform = "translateX(0%)";
tabIndicator.classList.add("signIn")
LoginContainer.style.transform = "translateX(0%)"
LoginContainer.classList.add("trans")
signUpContainer.style.transform = "translateX(0%)"
signUpContainer.classList.add("Enable")
container.style.height = "600px"




})





