/*

declare empty Set, keep on adding characters if not already added
iterate througgh the set and convert it intro string and return it

time complexity O(n)

edge case: empty string
*/

function removeDuplicates(text) {
    const seen = new Set();
    for (const c of text) {
        if (!seen.has(c)) {
            seen.add(c);
        }
    }
    let answer = "";
    for (const c of seen) {
        answer = answer + c;
    }
    return answer;
}

function countDuplicates(text) {
    const seen = new Set();
    for (const c of text) {
        if (!seen.has(c)) {
            seen.add(c);
        }
    }
    return text.length - seen.size;
}

console.log(removeDuplicates("swiss"));
console.log(removeDuplicates("banana"));
console.log(removeDuplicates("abc"));
console.log(removeDuplicates(""));
console.log(removeDuplicates("b1a1b"));

console.log(countDuplicates("swiss"));
console.log(countDuplicates("banana"));
console.log(countDuplicates("abc"));