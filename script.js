let inputNo = '', op = ''
let number1 = 0, number2 = 0, result = 0

const display = document.querySelector('.display-input').firstChild
const blurDisplay = document.querySelector('.blur')
const inputvalue = document.getElementsByName('number')
const operator = document.getElementsByName('operator')
const equalOperator = document.querySelector('#equal')

blurDisplay.style.color = 'grey'

inputvalue.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    if(inputNo === result){
      inputNo = ''
      display.textContent = ''
      result = 0
    }
    inputNo += btn.textContent 
    display.textContent += btn.textContent
    if (op != ''){
      number2 = Number(inputNo)
      console.log(number1,op,number2)
      blurDisplay.textContent = operation(number1,op,number2)
    }
  })
})

operator.forEach(btn=>{
  btn.addEventListener('click', ()=>{
    number1 = Number(inputNo)
    inputNo = ''
    op = btn.textContent
    display.textContent += btn.textContent 
  })
})

equalOperator.addEventListener('click',()=>{
  console.log(number1,op,number2)
  display.textContent = operation(number1,op,number2)
  inputNo = result
  blurDisplay.textContent = ''
  op = ''
})

function operation(num1, operator, num2){
  switch(operator){
    case ' x ':
      result = Multiplication(num1,num2)
    break
    case ' + ':
      result = Addition(num1,num2)
    break
    case ' ÷ ':
      result = Division(num1,num2)
    break
    case ' - ':
      result = Subtraction(num1,num2)
    break
  }
  return result
}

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