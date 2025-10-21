
function Lecturer(firstName, surname, empNumber, course, modules) {
    this.firstName = firstName;
    this.surname = surname;
    this.empNumber = empNumber;
    this.course = course;
    this.modules = modules;
}


function DisplayLecturer() {
    let lecturer = new Lecturer(
        prompt("Enter first name:"),
        prompt("Enter surname:"),
        prompt("Enter employee number:"),
        prompt("Enter course:"),
        [prompt("Enter module 1:"), prompt("Enter module 2:"), prompt("Enter module 3:")]
    );

   
    document.body.innerHTML += `
        <div>
            <h2>Lecturer Details</h2>
            <p>Name: ${lecturer.firstName} ${lecturer.surname}</p>
            <p>Employee Number: ${lecturer.empNumber}</p>
            <p>Course: ${lecturer.course}</p>
            <p>Modules: ${lecturer.modules.join(', ')}</p>
        </div>
    `;
}
