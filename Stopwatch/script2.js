let seconds=1
let id=null
const timeElement=document.getElementById("timer")
function displayTime(){
    timeElement.innerText=seconds
    seconds++
}

function start(){
    id=setInterval(displayTime,100)
}

function stopIt(){
    clearInterval(id)
}

function cleann(){
    clearInterval(id)
    seconds=0
    timeElement.innerText=seconds
}