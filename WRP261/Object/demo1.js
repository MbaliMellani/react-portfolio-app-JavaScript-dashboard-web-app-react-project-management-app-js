
function person(fname,lname,age){
    this.FirstName = fname
    this.surname = lname
    this.Age = age
}

let student1 = new person("Joshua", "Clinton",30);
let student2 = new person("John", "Doe",30);
let student3 = new person("Philo", "Novemeber",17);

console.log(student1);
console.log(student2);
console.log(student3);


let name = prompt("What is your name?")
let surname = prompt("What is your surname?")
let age = prompt("How old are you?")
