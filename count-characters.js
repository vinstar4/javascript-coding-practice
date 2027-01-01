/*
APPROACH :- go through string character by character
for each character update the character and count in the answer object
return it

complexity is O(n) as loop runs n times where n is size of input
edge case: for empty string it returns empty object

*/

function countCharacters(text) {
    const answer ={};
    for(const c of text){
        if(answer[c]===undefined){
            answer[c]=1;
        }
        else {
            answer[c] = answer[c]+1;

        }
    }
    return answer;
}

function findRepeated(text){
    const obj1 = countCharacters(text);
    const ans = {};
    for(const i in obj1){
        if(obj1[i]>1){
            ans[i] = obj1[i];
        }
    }
    return ans;
}

console.log(countCharacters("word"));
console.log(countCharacters("noon"));
console.log(countCharacters(""));

console.log(findRepeated("word"));
console.log(findRepeated("noon"));
console.log(findRepeated(""));
console.log(findRepeated("hello"));