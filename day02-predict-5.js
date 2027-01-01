console.log(getId(4));      // line 1
console.log(format);        // line 2
console.log(format("ok"));  // line 3

function getId(n) {
  return `TC-${n}`;
}

var format = (text) => text.toUpperCase();