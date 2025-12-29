//Functions
 
function hello():string{
    return "Hello";
}

//console.log(hello());


//Functions with single parameter
function helloParam(name:string):string{//
    return "Hello"+name;//
}

//console.log(helloParam("John"));


//Functions with multiple parameter
function add(num1:number,num2:number):number{
    return num1 + num2;
}

//console.log("Sum is : "+ add(10,20));


//Functions with optional parameter
function display(id:number,name:string,role?:string){
    console.log("Id : "+id);
    console.log("Name : "+name);
    if(role!=undefined)
    console.log("Role : "+role);
}

//display(1,"John");


//Functions with default value in the parameter
function displayWithDefaultValue(id:number,name:string,role:string="Normal"){
    console.log("Id : "+id);
    console.log("Name : "+name);
    console.log("Role : "+role);
}


//displayWithDefaultValue(1,"John");
//displayWithDefaultValue(1,"John","Admin");


//Passing function as a parameters
function calculator(fun:any):any{
    return fun(10,20);
}

//console.log(calculator(add));


//Returning a function as such
function calculatorReturn():any{
    function subtract(num1:number,num2:number):number{
        return num1-num2;
    }
    return subtract;
}

var sub = calculatorReturn();
//console.log(sub(100,10)); // or console.log(calculatorReturn()(100,10)) no need for variable


//Anonymous functions
var helloAnonymous = function (name:string):any{
    return "Hello anonymous"+name;
}

//console.log(helloAnonymous("John"));


//Function overloading
function doubleMe(x:number);
function doubleMe(x:string);
function doubleMe(x:any){
    if(x && typeof x==="number"){
        console.log(x*2);}
    else if(x && typeof x ==="string"){
        console.log(x + x);}
}

//doubleMe(4);
//doubleMe("john");


//rest parameter - accepting any number of parameters
var product = function(...numbers){
    var result =1;
    for(var i=0;i<numbers.length;i++){
            result*=numbers[i];

    }
    return result;
}

console.log(product(2,3,4,5));

//rest parameter should be at last along with other parameters

//function name(x:number,y:number,...numbers)
//to restrict the rest parameter type ...numbers:number[], as its an array type