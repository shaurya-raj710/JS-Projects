let num = document.getElementById("timer")

let btn = document.getElementById("start")

btn.addEventListener("click", function(){
    num.innerText = Number(num.innerText)+1
})