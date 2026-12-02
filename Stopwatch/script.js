let num = document.getElementById("timer")

let btn = document.getElementById("start")
let stopp = document.getElementById("stop")

let timer;

btn.addEventListener("click", function(){
    
    setInterval(function(){
        num.innerText = Number(num.innerText)+1
    }, 1200)
})

stop.addEventListener("click", function(){
    
})

