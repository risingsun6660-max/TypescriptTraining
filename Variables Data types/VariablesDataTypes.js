//number data type
var x = 123;
console.log(x);
//string data type
var y = "Any Strring";
var z = 'Sinle quotes string';
var d = "Another string";
console.log(y);
console.log(z);
console.log(d);
//boolean data type
var a = true;
console.log(a);
//any data type
var b = 12345;
var c = {
    productId: 1,
    productName: "iphone",
    quantity: 1000
};
console.log(c);
//enum data type
var Gender;
(function (Gender) {
    Gender[Gender["Male"] = 0] = "Male";
    Gender[Gender["Female"] = 1] = "Female";
})(Gender || (Gender = {}));
console.log(Gender.Male);
console.log(Gender.Female);
console.log(Gender[0]);
console.log(Gender[1]);
var Weekdays;
(function (Weekdays) {
    Weekdays[Weekdays["Saturday"] = 6] = "Saturday";
    Weekdays[Weekdays["Sunday"] = 7] = "Sunday";
})(Weekdays || (Weekdays = {}));
console.log(Weekdays[6]);
console.log(Weekdays[7]);
