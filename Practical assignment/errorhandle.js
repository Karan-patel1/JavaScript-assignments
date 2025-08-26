
    try {
      let x = 10, y = 0;
      if (y === 0) throw new Error("Division by zero is not allowed");
      let result = x / y;
      console.log(result);
    } catch (error) {
      console.error("Error:", error.message);
    } finally {
      console.log("Program finished");
    }
  
