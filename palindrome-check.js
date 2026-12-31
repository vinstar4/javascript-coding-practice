/*
APPROACH:- 2 pointer approach, start pointer at 0 and end pointer at the last character of the string,
compare start and end character for each iteration, if they both match then increment the start and 
decrement the end and then continue
if they dont match immeidately return false

if loop runs without returning anything, then just return true

edge cases is a blank string where loop doesnt runs

time complexity is O of n since
for a character of length n the loop will run n/2 times if its a palindrome before returning true
*/
function isPalindrome(text){
    let start = 0;
    let end = text.length -1;

    while(start < end){
        if (text[start]===text[end]){
            start++;
            end--;
            continue;
        }
        else {
            return false;
        }
    }
    return true;

}

function isPalindromePhrase(text){
    text=text.toLowerCase();
    let text_nospace="";
    for(let i=0; i< text.length; i++){
        if(text[i]!==" "){
            text_nospace=text_nospace+text[i];
        }

       
    }
     return isPalindrome(text_nospace);

}

console.log(isPalindrome("madam"));
console.log(isPalindrome("ward"));
console.log(isPalindrome("a"));
console.log(isPalindrome(""));
console.log(isPalindrome("noon"))

console.log(isPalindromePhrase("Nurses run"));
console.log(isPalindromePhrase("Madc      dam"));
console.log(isPalindromePhrase("ICU ward"));