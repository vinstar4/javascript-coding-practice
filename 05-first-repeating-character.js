/*

create empty object call seen, for each character if its not in seen add it, if its in seen just return it. 
after the loop return null
complexity O(n) at worst it will iterate through each character once
edge cases: empty string
note spaces are ignored using  text = text.replaceAll(" ", "");
*/

function firstRepeatingChar(text) {
    text = text.replaceAll(" ", "");

    const seen = {};
    for (const c of text) {
        if (seen[c] === undefined) {
            seen[c] = 1;
        }
        else {
            return c;
        }
    }
    return null;
}

console.log(firstRepeatingChar("swiss"));
console.log(firstRepeatingChar("abba"));
console.log(firstRepeatingChar("abc"));
console.log(firstRepeatingChar(""));
console.log(firstRepeatingChar("a1b1a"));
console.log(firstRepeatingChar("ab c d a")  );
console.log(firstRepeatingChar("a b c")  ) ;