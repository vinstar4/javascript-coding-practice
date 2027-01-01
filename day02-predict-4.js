var retries = 3;

function checkRetries() {
  console.log(retries);   // line 1
  let  retries = 5;
  console.log(retries);   // line 2
}

checkRetries();
console.log(retries);     // line 3