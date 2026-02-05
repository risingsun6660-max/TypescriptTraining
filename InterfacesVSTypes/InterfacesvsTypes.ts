//key differences
//Declaration merging - interfaces are dynamic in that we can add to the existing ones easily

interface superHero{
    name:string;
    powers:string[];
}

interface superHero{
    age:number
}

const hero:superHero = {
   name:"john",
   powers:["fly"],
   age:31
}

//the above cant be done with types as it will say duplicate identifier

//2 difference is Extending

interface IsuperHero{
    name:string;
    powers:string[];
}
interface User{
    member:boolean
}

interface IsuperHero extends User{
    foo:string
}

const superHero1:IsuperHero = {
    name:"john",
    powers:[],
    foo:"xyz",
    member:true
}

console.log(superHero1.name);

//above extending can be done using type using intersection but is not the same as interface extending

type tsuperHero = {
    name:string;
    powers:string[];
}
type User1 = {
    member:boolean
}

type superHero1 = tsuperHero & User1 & {
    foo:string
}

const superHero2:superHero1 = {
    name:"john",
    powers:[],
    foo:"xyz",
    member:true
}