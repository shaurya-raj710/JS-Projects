let num = document.getElementById("timer")
let btn = document.getElementById("start")
let stopp = document.getElementById("stop")
let clearr = document.getElementById("clear")

let timer;

btn.addEventListener("click", function(){
    setInterval(function(){
        num.innerText = Number(num.innerText)+1
    }, 500)
})


stopp.addEventListener("click", function(){
    clearInterval(num)
    
})

clearr.addEventListener("click", function(){
    num.innerText = 0   
    flag=false
})
