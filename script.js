let inputNo = ''
let number1 = 0, number2 = 0

const display = document.querySelector('.display-input').firstChild
const inputvalue = document.getElementsByName('number')
const operator = document.getElementsByName('operator')

inputvalue.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    inputNo += btn.textContent 
    number1 = Number(inputNo)
    display.textContent += btn.textContent
  })
})

operator.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    inputNo += btn.textContent
    display.textContent += btn.textContent
    number2 = inputNo.split(btn.textContent)
    console.log(number2)
    number2 = Number(number2[1])
    console.log(number1,number2)
  })
})



function Addition(x,y){
  return x + y
}

function Multiplication(x,y){
  return x * y
}

function Subtraction(x,y){
  return x - y
}

function Division(x,y){
  return round(x/y)
}

function round(number) {
  const factor = Math.pow(10, 3);
  return Math.round(number * factor) / factor;
}