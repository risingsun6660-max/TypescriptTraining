//number data type
var x:number = 123;
console.log(x);

//string data type
var y:string = "Any Strring";
var z:string = 'Sinle quotes string';
var d:string = `Another string`;

console.log(y);
console.log(z);
console.log(d);

//boolean data type
var a:boolean = true;
console.log(a);

//any data type

var b:any = 12345;

var c:any = {
    productId:1,
    productName:"iphone",
    quantity:1000
}

console.log(c);


//enum data type

enum Gender{
    Male,
    Female
}

console.log(Gender.Male);
console.log(Gender.Female);

console.log(Gender[0]);
console.log(Gender[1]);


enum Weekdays{
    Saturday=6,
    Sunday=7
}

console.log(Weekdays[6]);
console.log(Weekdays[7]);