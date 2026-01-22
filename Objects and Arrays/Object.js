var student = {
    id: 123,
    name: "john",
    score: 78
};
console.log(student.name);
console.log(student.score);
console.log(student.id);
for (var item in student) {
    console.log(item);
    console.log(student[item]);
}
var courses = ["Angular", "Java", "Python", "Spring"];
//courses.push(20); //compiler error as by default tyoescript assumes this as string array
var courses1 = ["Angular", "Java", "Python", "Spring", 10]; //if number also declared then both string and numbers are allowed
courses1.push(20);
for (var i = 0; i < courses1.length; i++) {
    console.log(courses1[i]);
}
//destructuring arrays
var x = courses[0];
var y = courses[1];
var a = courses[0], b = courses[1], c = courses[2];
console.log(x);
console.log(y);
console.log(a);
console.log(b);
console.log(c);
//destructuring objects
var person = {
    id: 123,
    firstName: "john",
    lastName: "Bailey",
    score: 78
};
var firstName = person.firstName, lastName = person.lastName;
console.log(firstName + " " + lastName);
