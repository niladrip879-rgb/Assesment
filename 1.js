function assignGrade(marks) {
  if (marks < 0 && marks > 100) {
    console.log("Invalid marks");
    return;
  } else if (marks >= 90 && marks <= 100) {
    console.log("A++");
    return;
  } else if (marks >= 80 && marks <= 89) {
    console.log("A");
    return;
  } else if (marks >= 70 && marks <= 79) {
    console.log("B");
    return;
  } else if (marks >= 60 && marks <= 69) {
    console.log("C");
    return;
  } else if (marks >= 40 && marks <= 59) {
    console.log("D");
    return;
  } else {
    console.log("Fail");
  }
}
assignGrade(40)