let employees = [
    {
        id: 101,
        name: "Arun",
        department: "IT",
        salary: 45000,
        experience: 2,
        skills: ["HTML", "CSS", "JavaScript"],
        joiningDate: "2022-06-15"
    },
    {
        id: 102,
        name: "Priya",
        department: "HR",
        salary: 35000,
        experience: 3,
        skills: ["Communication", "Recruitment"],
        joiningDate: "2021-08-20"
    },
    {
        id: 103,
        name: "Rahul",
        department: "IT",
        salary: 75000,
        experience: 5,
        skills: ["JavaScript", "React", "Node.js"],
        joiningDate: "2019-04-10"
    },
    {
        id: 104,
        name: "Divya",
        department: "Finance",
        salary: 55000,
        experience: 4,
        skills: ["Excel", "Accounting"],
        joiningDate: "2020-01-15"
    },
    {
        id: 105,
        name: "Karthik",
        department: "Marketing",
        salary: 28000,
        experience: 1,
        skills: ["SEO", "Marketing"],
        joiningDate: "2023-07-05"
    },
    {
        id: 106,
        name: "Sneha",
        department: "IT",
        salary: 95000,
        experience: 6,
        skills: ["C#", ".NET", "SQL"],
        joiningDate: "2018-09-12"
    },
    {
        id: 107,
        name: "Vijay",
        department: "Sales",
        salary: 60000,
        experience: 2,
        skills: ["Sales", "Communication"],
        joiningDate: "2022-11-18"
    },
    {
        id: 108,
        name: "Meena",
        department: "IT",
        salary: 110000,
        experience: 7,
        skills: ["Java", "Spring", "SQL"],
        joiningDate: "2017-03-25"
    }
];


// 1. Display all employees using forEach()

function displayEmployees() {

    console.log("----- All Employees -----");

    employees.forEach(function(employee) {
        console.log(employee);
    });
}

displayEmployees();


// 2. Find employees whose salary is greater than 40000 using filter()

let highSalaryEmployees = employees.filter(function(employee) {
    return employee.salary > 40000;
});

console.log("----- Employees with salary greater than 40000 -----");
console.log(highSalaryEmployees);


// 3. Find a particular employee using find()

function searchEmployee(id) {

    let employee = employees.find(function(employee) {
        return employee.id === id;
    });

    if (employee) {
        console.log("Employee Found:");
        console.log(employee);
    } else {
        console.log("Employee not found");
    }

    return employee;
}


// 4. Calculate total salary using reduce()

function calculateTotalSalary() {

    let totalSalary = employees.reduce(function(total, employee) {
        return total + employee.salary;
    }, 0);

    console.log("Total Salary:", totalSalary);

    return totalSalary;
}

calculateTotalSalary();


// 5. Check whether at least one employee has salary above 100000

let salaryCheck = employees.some(function(employee) {
    return employee.salary > 100000;
});

console.log("Employee salary above 100000:", salaryCheck);


// 6. Check whether every employee has at least 1 year experience

let experienceCheck = employees.every(function(employee) {
    return employee.experience >= 1;
});

console.log("Every employee has at least 1 year experience:", experienceCheck);


// 7. Sort employees by salary from highest to lowest

let sortedEmployees = [...employees].sort(function(a, b) {
    return b.salary - a.salary;
});

console.log("----- Employees Sorted By Salary -----");
console.log(sortedEmployees);


// 8. Array Manipulation

// Add employee using push()

let employee109 = {
    id: 109,
    name: "Suresh",
    department: "Support",
    salary: 32000,
    experience: 2,
    skills: ["Support", "Communication"],
    joiningDate: "2022-05-10"
};

employees.push(employee109);

console.log("After push():");
console.log(employees);


// Remove last employee using pop()

employees.pop();

console.log("After pop():");
console.log(employees);


// Add employee at beginning using unshift()

let employee110 = {
    id: 110,
    name: "Anitha",
    department: "Admin",
    salary: 40000,
    experience: 3,
    skills: ["Management", "Excel"],
    joiningDate: "2021-03-12"
};

employees.unshift(employee110);

console.log("After unshift():");
console.log(employees);


// Remove first employee using shift()

employees.shift();

console.log("After shift():");
console.log(employees);


// 9. Object Destructuring

let firstEmployee = employees[0];

let {
    name,
    department,
    salary
} = firstEmployee;

console.log("----- Object Destructuring -----");
console.log("Name:", name);
console.log("Department:", department);
console.log("Salary:", salary);


// Array Destructuring

let [skill1, skill2, skill3] = firstEmployee.skills;

console.log("----- Array Destructuring -----");
console.log("Skill 1:", skill1);
console.log("Skill 2:", skill2);
console.log("Skill 3:", skill3);


// 10. Spread Operator

let newEmployeeArray = [...employees];

console.log("----- New Employee Array Using Spread -----");
console.log(newEmployeeArray);


// 11. Rest Operator

function displaySkills(employeeName, ...skills) {

    console.log("Employee Name:", employeeName);
    console.log("Skills:", skills);
}

displaySkills("Arun", "HTML", "CSS", "JavaScript");


// 12. Add Employee Function

function addEmployee(employee) {

    employees.push(employee);

    console.log("Employee added successfully");
}


// Delete Employee Function

function deleteEmployee(id) {

    let index = employees.findIndex(function(employee) {
        return employee.id === id;
    });

    if (index !== -1) {

        employees.splice(index, 1);

        console.log("Employee deleted successfully");

    } else {

        console.log("Employee not found");
    }
}


// Search Employee Function

function searchEmployeeById(id) {

    let employee = employees.find(function(employee) {
        return employee.id === id;
    });

    if (employee) {
        console.log(employee);
    } else {
        console.log("Employee not found");
    }
}


// Calculate Total Salary Function

function getTotalSalary() {

    return employees.reduce(function(total, employee) {
        return total + employee.salary;
    }, 0);
}


// Display Employees Function

function showEmployees() {

    employees.forEach(function(employee) {
        console.log(employee);
    });
}


// 13. Salary Category

function salaryCategory(salary) {

    if (salary >= 0 && salary <= 30000) {

        return "Junior";

    } else if (salary >= 30001 && salary <= 60000) {

        return "Mid Level";

    } else {

        return "Senior";
    }
}


console.log("----- Salary Categories -----");

employees.forEach(function(employee) {

    console.log(
        employee.name + " - " + salaryCategory(employee.salary)
    );

});


// 14. Joining Date

console.log("----- Joining Date Details -----");

employees.forEach(function(employee) {

    let date = new Date(employee.joiningDate);

    console.log(
        employee.name,
        "Joining Year:",
        date.getFullYear(),
        "Joining Month:",
        date.getMonth()
    );

});


// 15. User Input using prompt()

let employeeId = Number(prompt("Enter Employee ID:"));

let searchedEmployee = employees.find(function(employee) {

    return employee.id === employeeId;

});

if (searchedEmployee) {

    console.log("----- Employee Details -----");
    console.log(searchedEmployee);

} else {

    console.log("Employee not found");

}


// Bonus Task - Menu Driven Employee Management System

function employeeMenu() {

    let choice;

    do {

        choice = prompt(
            "Employee Management System\n\n" +
            "1. Display All Employees\n" +
            "2. Add Employee\n" +
            "3. Search Employee\n" +
            "4. Filter High Salary Employees\n" +
            "5. Calculate Total Salary\n" +
            "6. Sort By Salary\n" +
            "7. Delete Employee\n" +
            "8. Exit\n\n" +
            "Enter your choice:"
        );


        switch (choice) {

            case "1":

                showEmployees();

                break;


            case "2":

                let id = Number(prompt("Enter Employee ID:"));
                let employeeName = prompt("Enter Employee Name:");
                let employeeDepartment = prompt("Enter Department:");
                let employeeSalary = Number(prompt("Enter Salary:"));
                let employeeExperience = Number(prompt("Enter Experience:"));

                let newEmployee = {
                    id: id,
                    name: employeeName,
                    department: employeeDepartment,
                    salary: employeeSalary,
                    experience: employeeExperience,
                    skills: [],
                    joiningDate: new Date()
                };

                addEmployee(newEmployee);

                break;


            case "3":

                let searchId = Number(prompt("Enter Employee ID:"));

                searchEmployeeById(searchId);

                break;


            case "4":

                let highSalary = employees.filter(function(employee) {

                    return employee.salary > 40000;

                });

                console.log("----- High Salary Employees -----");
                console.log(highSalary);

                break;


            case "5":

                console.log("Total Salary:", getTotalSalary());

                break;


            case "6":

                employees.sort(function(a, b) {

                    return b.salary - a.salary;

                });

                console.log("----- Sorted Employees -----");
                console.log(employees);

                break;


            case "7":

                let deleteId = Number(prompt("Enter Employee ID to delete:"));

                deleteEmployee(deleteId);

                break;


            case "8":

                console.log("Employee Management System Closed");

                break;


            default:

                console.log("Invalid choice");

        }

    } while (choice !== "8");
}


// Start Menu

employeeMenu();