const num1 = document.getElementById("num1")
const num2 = document.getElementById("num2")
const addBtn = document.getElementById("addBtn")
const output = document.getElementById("output")

function addition(event) {
    event.preventDefault();
    let result = Number(num1.value ) + Number(num2.value);
    output.innerHTML = "Addition result: " + result;
    
}
addBtn.addEventListener("click", addition)