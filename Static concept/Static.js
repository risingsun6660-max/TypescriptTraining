var Check = /** @class */ (function () {
    function Check() {
    }
    Check.prototype.display = function () {
        Check.bankName = "Bank of America";
        console.log(Check.bankName);
    };
    return Check;
}());
var check = new Check();
//check.bankName; //Cannot access static variables with an object
Check.bankName = "BOA"; //STATIC Variables should be accessed by class name
check.display(); //accessing a static variable via an object
var Calculater = /** @class */ (function () {
    function Calculater() {
    }
    Calculater.sum = function (num1, num2) {
        return num1 + num2;
    };
    Calculater.sub = function (num1, num2) {
        return num1 - num2;
    };
    return Calculater;
}());
console.log(Calculater.sum(10, 20));
console.log(Calculater.sub(30, 20));
