function calculator(num1, num2, operator) {
  switch (operator) {
    case "+":
      console.log(num1 + num2);
      break;
    case "-":
      console.log(num1 - num2);
      break;
    case "*":
      console.log(num1 * num2);
      break;
    case "/": {
      if (num2 == 0) {
        console.log("cannot divide by zero");
        break;
      } else {
        console.log(num1 / num2);
        break;
      }
    }
    case "%": {
      if (num2 == 0) {
        console.log("modulo operation cannot performed");
        break;
      } else {
        console.log(num1 % num2);
        break;
      }
    }
  }
}
calculator(5,8,'+')
calculator(5,0,'/')
calculator(0,5,'/')
calculator(0,5,'*')
calculator(5,2,'%')