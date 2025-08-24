// EXERCISE 1

const ExerciseObj1 = () => {
    const student = {
        fullName: "Jane Doe",
        age: 21,
        gender: "Female"
    };

    let { fullName: studentName, age: studentAge, gender: studentGender } = student;

    console.log(`\nExercise 1:\nName: ${studentName}, Age: ${studentAge}, Gender: ${studentGender}`);
};
ExerciseObj1();


// EXERCISE 2

const ExerciseObj2 = () => {
    const teacher = {
        fullName: "Mr. Brown",
        age: 40,
        gender: "Male"
    };

    let { fullName: teacherName, age: teacherAge, gender: teacherGender } = teacher;

    console.log(`\nExercise 2:\nName: ${teacherName}, Age: ${teacherAge}, Gender: ${teacherGender}`);
};
ExerciseObj2();


// EXERCISE 3

const ExerciseObj3 = () => {
    const employee = {
        fullName: "Sara Lee",
        age: 35,
        gender: "Female",
        addresses: ["Office Street, NY", "Home Avenue, NJ"]
    };

    let { fullName: empName, age: empAge, gender: empGender, addresses: [officeAddress, homeAddress] } = employee;

    console.log(`\nExercise 3:\nName: ${empName}, Age: ${empAge}, Gender: ${empGender}`);
    console.log(`Office Address: ${officeAddress}`);
    console.log(`Home Address: ${homeAddress}`);
};
ExerciseObj3();


// EXERCISE 4

const ExerciseObj4 = () => {
    const teacher2 = {
        fullName: "Ms. Green",
        age: 29,
        gender: "Female",
        location: {
            street: "123 Main St",
            district: "Downtown"
        }
    };

    let {
        fullName: tName,
        age: tAge,
        gender: tGender,
        location: { street, district }
    } = teacher2;

    console.log(`\nExercise 4:\nName: ${tName}, Age: ${tAge}, Gender: ${tGender}`);
    console.log(`Street: ${street}, District: ${district}`);
};
ExerciseObj4();


// EXERCISE 5

const ExerciseObj5 = () => {
    const student2 = {
        firstName: "Liam",
        lastName: "Nguyen",
        age: 22
    };

    let { firstName, lastName, age, gender = "Male" } = student2;

    console.log(`\nExercise 5:\nFirst Name: ${firstName}, Last Name: ${lastName}, Age: ${age}, Gender: ${gender}`);

    student2.gender = gender;

    const propertyCount = Object.keys(student2).length;
    console.log(`Total properties in student2 object: ${propertyCount}`);
};
ExerciseObj5();
