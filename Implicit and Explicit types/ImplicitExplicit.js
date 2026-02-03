//implicit types - by default they are inferred on the value being assigned
var x = 5; //inferred as number
// x = "hello"; cannot assign a string to number
var foo = ["angular", "java", "spring"]; //inferred as string array
//foo.push(1); cannot assign a number
//explicit types 
//1. type declaration - explicitly declaring the type by semi colon
var age;
age = 34;
function greet(name) {
    return "Hi ".concat(name, ", are you ").concat(age, " years old");
}
console.log(greet("john"));
var dog = {
    fName: "jimmy",
    hobby: "eating"
};
console.log(dog.fName, dog.hobby);
var bird = {
    fname: "Cuckoo",
    hobby: "flying"
};
console.log(bird.fname, bird.hobby);
//3c Conditional types and generics
//consider a scenario where we need a string array to be returned if we pass string and number as an array element if number is passed
function processValue(value) {
    if (typeof value === "string") {
        return value.split("");
    }
    else {
        return [value];
    }
}
var result = processValue(110); //here we are not using any typescript as no type is defined
function processValue1(value) {
    if (typeof value === "string") {
        return value.split("");
    }
    else {
        return [value];
    }
}
var result1 = processValue1(110); //but here its shown as string or number but we know if a number
function processValue2(value) {
    if (typeof value === "string") {
        return value.split("");
    }
    else {
        return [value];
    }
}
var result2 = processValue2(110);
var result3 = processValue2("hello");
console.log(result2);
var superHero = {
    weakness: "pie",
    power: ['fly', 'invisible']
};
console.log(superHero.weakness, superHero.power);
//3e ENUM - enumerations
// They are useful when you have a fixed set of values
var BoxSizes;
(function (BoxSizes) {
    BoxSizes[BoxSizes["Small"] = 40] = "Small";
    BoxSizes[BoxSizes["Medium"] = 80] = "Medium";
    BoxSizes[BoxSizes["Large"] = 120] = "Large";
    BoxSizes["Bomb"] = "bomb";
})(BoxSizes || (BoxSizes = {}));
//BoxSizes.Small = 20;//cannot change values in the enum as they are readonly
var get_info = 1;
var get_length = 2;
var get_task = 3;
var get_payload = 4;
//we can convert the above to enum as below
var Task;
(function (Task) {
    Task[Task["get_info"] = 1] = "get_info";
    Task[Task["get_length"] = 2] = "get_length";
    Task[Task["get_task"] = 3] = "get_task";
    Task[Task["get_payload"] = 4] = "get_payload";
})(Task || (Task = {}));
console.log(Task);
