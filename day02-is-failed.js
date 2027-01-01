const isFailed = function (status) {
    return status === "Failed";
};

console.log(isFailed("Failed"));
console.log(isFailed("Passed"));
console.log(isFailed("failed"));