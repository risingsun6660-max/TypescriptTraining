//implicit types - by default they are inferred on the value being assigned

let x = 5; //inferred as number
// x = "hello"; cannot assign a string to number

let foo = ["angular","java","spring"];//inferred as string array
//foo.push(1); cannot assign a number


//explicit types 
//1. type declaration - explicitly declaring the type by semi colon

let age:number;
age = 34;
function greet(name:string) {
    return `Hi ${name}, are you ${age} years old`;
}
console.log(greet("john"));

//2. type assertion - telling typescript that we know the type better than you

//const element = document.getElementById('amount') as HTMLInputElement; //ENSURES WE HAVE ALL THE METHODS AVAILABLE FOR THE INPUT TAG


//3. custom types
//3a type alias
type Favourites = "eating" | "running" | 3;
type Animal = {
    fName:string;
    hobby:Favourites
}

let dog:Animal = {
    fName: "jimmy",
    hobby: "eating"
}

console.log(dog.fName, dog.hobby);


//3b interfaces

interface Favourites1 {
    hobby : "eating" | "flying" |3;
}

interface animal {
    fname:string;
    hobby:Favourites1['hobby']
}

let bird:animal = {
    fname:"Cuckoo",
    hobby:"flying"
}

console.log(bird.fname,bird.hobby);

//3c Conditional types and generics
//consider a scenario where we need a string array to be returned if we pass string and number as an array element if number is passed

function processValue(value){
    if(typeof value==="string")
    {
        return value.split("");
    }
    else{
        return [value];
    }
}

var result = processValue(110); //here we are not using any typescript as no type is defined

function processValue1(value:(string|number)):(string|number)[]{
    if(typeof value==="string")
    {
        return value.split("");
    }
    else{
        return [value];
    }
}

var result1 = processValue1(110);//but here its shown as string or number but we know if a number
//in such cases we can conditional types with generics

type ValueType<T> = T extends string[]? string[]:number[];

function processValue2<T>(value:T):ValueType<T>{
    if(typeof value==="string")
    {
        return value.split("") as ValueType<T>;
    }
    else{
        return [value] as ValueType<T>;
    }
}

var result2 = processValue2(110);
var result3 = processValue2("hello");
console.log(result2);

//3d Object record utility type

type superHeroAttributes = Record<'weakness'|'power',string|string[]>;
let superHero:superHeroAttributes ={
    weakness:"pie",
    power:['fly','invisible']
}

console.log(superHero.weakness,superHero.power);


//3e ENUM - enumerations
// They are useful when you have a fixed set of values

enum BoxSizes {
    Small=40,
    Medium=80,
    Large=120,
    Bomb = "bomb"
}
//BoxSizes.Small = 20;//cannot change values in the enum as they are readonly

let get_info = 1;
let get_length = 2;
let get_task = 3;
let get_payload = 4;

//we can convert the above to enum as below

enum Task{
    get_info = 1,
    get_length,
    get_task,
    get_payload
}

console.log(Task);