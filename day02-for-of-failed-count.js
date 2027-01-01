const results = ["Passed", "Failed", "Passed"];
let fc = 0;

for (const s of results) {
    
    console.log(`Result: ${s}`);
    if (s === "Failed") {
        fc++;
    }
}

console.log(`Failed count: ${fc}`);
