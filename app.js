"use strict";
class Student {
    name;
    age;
    department;
    constructor(name, age, department) {
        this.name = name;
        this.age = age;
        this.department = department;
    }
    display() {
        return `
            <p><strong>Name:</strong> ${this.name}</p>
            <p><strong>Age:</strong> ${this.age}</p>
            <p><strong>Department:</strong> ${this.department}</p>
        `;
    }
}
// Create object
let student = new Student("Alice", 21, "Information Technology");
// Show on webpage
let result = document.getElementById("output");
if (result) {
    result.innerHTML = student.display();
}
