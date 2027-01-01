const getId = (num) =>  `TC-${num}`; 
console.log(getId(7));
const isSlow = (ms)=>{
    return ms>3000

};

console.log(isSlow(4500));
console.log(isSlow(3000) );