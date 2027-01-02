// Approach: as case doesnt matter convert input to lower case
// iterate through each character and keep counting vowels and consonants and after iteration print the counts
// Time complexity:O(n)
// Edge case: blank strings, strings with all caps , caps and special character etc

function countLetters(text){

    text= text.toLowerCase();
    let v=0;
    let c=0;

    for(const ch of text){
        if(ch >= "a" && ch<="z"){
            if ("aeiou".includes(ch)){
                v++;
            }
            else {
                c++;
            }

        }
    }
    //Vowels: 6, Consonants: 9 output format
    console.log(`Vowels: ${v}, Consonants: ${c}`);
}

countLetters("Patient 101 Admitted");
countLetters("");
countLetters("B-12 ICU!"); 