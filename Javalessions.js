
function calculate(operator){
let num1 = Number(document.getElementById("number1").value)
let num2 = Number(document.getElementById("number2").value)

    if (operator == '+') console.log( num1 + num2);
    if (operator == '-') console.log( num1 - num2)
    if (operator == '/') console.log( num1 / num2)
    if(operator == '*') console.log( num1  *num2)
    }