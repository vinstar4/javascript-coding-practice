function runTest() {
  console.log(result);   // line 1

  if (true) {
    var result = "Passed";
  }

  console.log(result);   // line 2
}

runTest();
console.log(result);     // line 3