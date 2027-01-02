/*
approach:-
for blank string return blank immediately.
for others : split it array of words
go through each of them.
lower case entire word , then capitalize the first word
, time complexity: O(n)
, edge case: blank string

note: for..of loop like for (word of arr) here any modification in word 
is temporary it wont modify the array
you have to use for conventional loop
or if using for..of then make sure to reassign the modified word into the array
*/

function capitaliseWords(text) {
    if (text === "") {
        return text;
    }
    let count = 0;

    let arr = text.trim().split(/\s+/);
    for (let word of arr) {
        word = word.toLowerCase();
        word = word[0].toUpperCase() + word.slice(1);
        arr[count] = word;
        count++;
    }


    let ans = arr.join(" ");
    return ans;

}

console.log(capitaliseWords("blood      test report"));
console.log(capitaliseWords("dR aSHA rAO"));
console.log(capitaliseWords(""));