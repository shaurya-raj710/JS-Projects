let num = document.getElementById("timer")

let btn = document.getElementById("start")

btn.addEventListener("click", function(){
    
    setInterval(function(){
        num.innerText = Number(num.innerText)+1
    }, 1200)
})

