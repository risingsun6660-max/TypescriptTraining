let fruits = ["apple","banana",10];// implicit mixed array

let fruits1:(string|number)[] = ["apple","banana",10];//exp;icit mixed array
let fruits2:Array<string|number> = ["apple","banana",10];//same as above explicit mixed array


//tuples - a typed array with predefined length and types for each index

type hero = [string,number,string[]];

let superman = ["superman",38,["fly","hit"]];

console.log(superman);