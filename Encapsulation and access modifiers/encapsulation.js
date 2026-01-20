var Check = /** @class */ (function () {
    function Check() {
        this.custName = "hina";
    }
    Check.prototype.setBankName = function () {
        this._bankName = "BOA";
    };
    Check.prototype.getBankName = function () {
        return this._bankName;
    };
    return Check;
}());
//by default all are public even though we can explicitly mention
var check = new Check();
//check.bankName;//cannot access as its private
//check.custName = "john";//compiler error as its readonly
check.setBankName;
console.log(check.getBankName());
console.log("HELLO");
