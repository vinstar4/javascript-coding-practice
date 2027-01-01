let status = "Pending";

if (true) {
  let status = "Failed";
  var bugId = "BUG-7";
  console.log(status);   // line 1
}

console.log(status);     // line 2
console.log(bugId);      // line 3