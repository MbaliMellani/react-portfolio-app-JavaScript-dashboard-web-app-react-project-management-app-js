//Get
let student = {
    name: 'Simba',
    surname: 'Zengeni',
    language: 'English',


    get lang ( ) {
    return this.language;
    }
    }

    console.log(student.name+ "is teaching "+ student.lang + "subject");
    