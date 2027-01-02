const patients = ["Asha", "Ravi", "Meena", "John"];
//addPatient(name)	adds at the end. If the name is already there, prints Ravi is already in the list and adds nothing

function addPatient(name){
    let i= patients.indexOf(name)
    if(i!== -1){
        console.log(name+" is already in the list")
    }
    else {
        patients.push(name);
    }

}
// addEmergency(name)	adds at the front

function addEmergency(name){
    patients.unshift(name);
}
//removePatient(name)	removes by name. If missing, prints Zoya not found and changes nothing

function removePatient(name){
    let i= patients.indexOf(name)
    if(i === -1){
        console.log(name+" not found")
    }
    else {
        patients.splice(i,1);
    }

}

//findPatient(name)	prints Meena is at position 3 (people count from 1), or Zoya not found
function findPatient(name){
    let i= patients.indexOf(name)
    if(i === -1){
        console.log(name+" not found")
    }
    else {
       console.log(name+" is at position " + (i+1));
    }

}

//firstThree()	returns a copy of the first 3 patients, without changing the listll occurences? 

function firstThree(){
    let a = patients.slice(0,3);
    return a;

}

addPatient("Sara");
addPatient("Ravi");
addEmergency("Kiran");
removePatient("Ravi");
removePatient("Zoya");
findPatient("Meena");
findPatient("Zoya");
console.log(firstThree().join(", "));
console.log(patients.join(", "));