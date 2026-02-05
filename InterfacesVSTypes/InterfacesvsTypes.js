//key differences
//Declaration merging - interfaces are dynamic in that we can add to the existing ones easily
var hero = {
    name: "john",
    powers: ["fly"],
    age: 31
};
var superHero1 = {
    name: "john",
    powers: [],
    foo: "xyz",
    member: true
};
console.log(superHero1.name);
