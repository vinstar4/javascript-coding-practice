/*
first i convert the string to an rray i will use trim().split(\/s+\)
then i loop through the array from back to front and keep adding each word in output, at the end i will trim the output to remove additional space at end and return the result
loop will start at ength-1 and go backward till 0

edge case blank string.

time cmlexity O(n)
*/

function reverseWords(text){
     let ans=""
   
    let arr = text.trim().split(/\s+/);
   // console.log(arr)
    for (let i=arr.length-1;i>=0;i--){
        ans=ans+arr[i]+" ";
    }
    return ans.trim();


}

console.log(reverseWords("patient test report"))	;
console.log(reverseWords("ICU"));
console.log(reverseWords(""));
console.log(reverseWords("  blood   test  ")); 