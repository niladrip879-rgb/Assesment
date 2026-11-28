function priceSystem(totalPrice) {
  switch (true) {
    case totalPrice >= 10000:
      console.log("original price:", totalPrice);
      console.log("discount:", totalPrice * 0.2);
      console.log("final amount:", totalPrice - totalPrice * 0.2);
      break;
    case totalPrice >= 5000:
      console.log("original price:", totalPrice);
      console.log("discount:", totalPrice * 0.15);
      console.log("final amount:", totalPrice - totalPrice * 0.15);
      break;
    case totalPrice >= 2000:
      console.log("original price:", totalPrice);
      console.log("discount:", totalPrice * 0.1);
      console.log("final amount:", totalPrice - totalPrice * 0.1);
      break;
    default:
      console.log("original price:", totalPrice);
      console.log("discount:", "no discount available");
      console.log("final amount:", totalPrice);
      break;
  }
}

priceSystem(11000)