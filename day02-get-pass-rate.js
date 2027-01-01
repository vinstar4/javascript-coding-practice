function getPassRate(passed, total) {
    const passRate = (passed / total) * 100;
    return passRate;
}

console.log(getPassRate(45, 50));
console.log(getPassRate(0, 20));

