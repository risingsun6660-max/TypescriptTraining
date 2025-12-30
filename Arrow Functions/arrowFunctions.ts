var hello = ():string=> {
    return "Hello";
}

//console.log(hello());

//passing parameters in arrow functions/lambda functions
var helloParam = (name:string):string=> {
    return "Hello "+name;
}

//console.log(helloParam("John"));


//passing array of functions
var myarray:Array<any> = [];
for(var i=0;i<10;i++){
    myarray.push(():number=>{return i});
}

for(var i=0;i<10;i++){
console.log(myarray[i]());}
