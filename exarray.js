//ex1
const Exercise1 = () => {
    let person = ["John", "Smith", 20];

    const [fname, lname, age] = person;

    console.log("Exercise 1:");
    console.log("First Name:", fname);
    console.log("Last Name:", lname);
    console.log("Age:", age);
};

Exercise1();

//ex2
const Exercise2 = (name, age, gender) => {

    const staff = [name, age, gender];

    const [staff_name, staff_age, staff_gender] = staff;

    console.log("\nExercise 2:");
    console.log("Name:", staff_name);
    console.log("Age:", staff_age);
    console.log("Gender:", staff_gender);
};

Exercise2("Alice", 25, "Female");

//ex3
const Exercise3 = (firstname, lastname, age) => {
  
    const employee = [`${firstname} ${lastname}`, age];

    let gender = "Male";
    employee.push(gender); 

    const [fullname, employee_age, employee_gender = "Male"] = employee;

    console.log("\nExercise 3:");
    console.log("Full Name:", fullname);
    console.log("Age:", employee_age);
    console.log("Gender:", employee_gender);
};

Exercise3("Duo", "Sarth", 19);
