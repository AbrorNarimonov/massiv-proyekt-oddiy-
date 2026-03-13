const btn1 = document.getElementById("btn1")
const btn2 = document.getElementById("btn2")
const btn3 = document.getElementById("btn3")
const card = document.getElementById("card")

btn1.addEventListener("click", function(){

    card.style.background = "rgba(255,255,255,0.1)"
    card.style.backdropFilter = "blur(10px)"
    card.style.borderRadius = "20px"
    card.style.border = "1px solid rgba(255,255,255,0.2)"
    card.style.boxShadow = "0 10px 30px rgba(0,0,0,0.4)"

})

btn2.addEventListener("click", function(){

    card.style.background = "linear-gradient(135deg,#ff7e5f,#feb47b)"
    card.style.borderRadius = "40px"
    card.style.border = "none"
    card.style.boxShadow = "0 15px 35px rgba(0,0,0,0.5)"

})

btn3.addEventListener("click", function(){

    card.style.background = "#111"
    card.style.borderRadius = "10px"
    card.style.boxShadow = "0 0 10px #00f7ff, 0 0 30px #00f7ff, inset 0 0 10px #00f7ff"
})