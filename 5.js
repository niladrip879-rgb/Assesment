function atmWithdrawlSystem(totalBalance, amount) {
  if (totalBalance <= 0 || amount <= 0) console.log("Invalid input");
  else if (totalBalance < amount) {
    console.log("insufficient balance");
  } else if (totalBalance >= amount) {
    if (amount % 100 == 0) {
      totalBalance -= amount;
      console.log(`${amount} rs withdrawl completed`);
      console.log(`remaining balance is ${totalBalance} rs`);
    } else {
      console.log("please make amount as multiple of 100 ");
    }
  }
}
atmWithdrawlSystem(-12, 10);
atmWithdrawlSystem(100, 100);
