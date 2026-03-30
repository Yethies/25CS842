class Student {
    name: string;
    age: number;
    department: string;

    constructor(name: string, age: number, department: string) {
        this.name = name;
        this.age = age;
        this.department = department;
    }

    display(): string {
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