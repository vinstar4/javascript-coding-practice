/*
approach: - store the character and count in key value pair in object
then iterate through original word and return  first character whose count is 1
if no such character found then return null

edge cases: empty  string, string with no duplicates, string containing numbers
for string containing numbers it will break if you ierate through the object in 2nd iteration 
because javascript stores numbers first followed by characters in ieration order

time complexity O(n) as 2 linear iterations
*/

function firstNonRepeatingChar(text){
    text=text.toLowerCase();
    
    const count = {};

    for (const c of text){
        if(count[c] === undefined){
            count[c] =1;
        }
        else {
            count[c] = count[c]+1;
        }
    }

    for(const i of text){
        if(count[i]===1){
            return i;
        }
    }
    return null;
} 

console.log(firstNonRepeatingChar("noone"));
console.log(firstNonRepeatingChar("swiss"));
console.log(firstNonRepeatingChar("level"));
console.log(firstNonRepeatingChar(""));
console.log(firstNonRepeatingChar("ab1a"));
console.log(firstNonRepeatingChar("aabb"));
console.log(firstNonRepeatingChar("Aab"));
console.log(firstNonRepeatingChar("Swiss"));