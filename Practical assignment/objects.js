
    let car = {
      brand: "Toyota",
      model: "Corolla",
      year: 2023
    };

    console.log("Brand:", car.brand);
    console.log("Model:", car["model"]);

    car.year = 2022;
    car.color = "Blue";

    console.log(car);
  