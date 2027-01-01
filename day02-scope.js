function getRunStatus(failedCount) {
    let message=""; 
  if (failedCount > 0) {
    message = "Run failed";
  } else {
     message = "Run passed";
  }
  return message;
}

console.log(getRunStatus(2));
console.log(getRunStatus(0));