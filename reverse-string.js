/*  
APPROACH:- .
Set output as blank string
loop through the input one character at a time
for each character keep adding that character in the output's prefix

APPROACH for reverseWithoutSpaces function  Same as reverseString, but skips spaces using continue

Time complexity: O(n), because the loop runs once per character

Edge case: empty string "" returns ""



*/

function reverseString(text) {
    let output="";
    for (const c of text){
        output = c +output;
    }
    return output;

}

function reverseWithoutSpaces(text){
    let output="";
    for (const c of text){
        if(c===" ")
            {continue;}

        output = c +output;
    }
    return output;
}

console.log(reverseString("ward"));
console.log(reverseString("Asha"));
console.log(reverseString(""));

console.log(reverseWithoutSpaces("ICU ward"));
console.log(reverseWithoutSpaces("a b c"));
console.log(reverseWithoutSpaces("ward"));
