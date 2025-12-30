var hello = function () {
    return "Hello";
};
//console.log(hello());
//passing parameters in arrow functions/lambda functions
var helloParam = function (name) {
    return "Hello " + name;
};
//console.log(helloParam("John"));
//passing array of functions
var myarray = [];
for (var i = 0; i < 10; i++) {
    myarray.push(function () { return i; });
}
for (var i = 0; i < 10; i++) {
    console.log(myarray[i]());
}
