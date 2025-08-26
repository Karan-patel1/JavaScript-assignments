
   //1
   for (let i = 1; i <= 10; i++) {
      console.log(i);
    }

    //2
    let sum = 0, i = 1;
    while (i <= 20) {
      if (i % 2 === 0) sum += i;
      i++;
    }
    console.log("Sum of even numbers:", sum);

    //3
    
let input;
    do {
      input = parseInt(prompt("number greater than 10"));
    } while (input <= 10);
    console.log("You entered:", input);
  