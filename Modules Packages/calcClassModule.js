"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Calculator = void 0;
var Calculator = /** @class */ (function () {
    function Calculator() {
    }
    Calculator.prototype.add = function (num1, num2) {
        return num1 + num2;
    };
    Calculator.prototype.sub = function (num1, num2) {
        return num1 - num2;
    };
    return Calculator;
}());
exports.Calculator = Calculator;
var Calculator1 = /** @class */ (function () {
    function Calculator1() {
    }
    Calculator1.prototype.multiply = function (num1, num2) {
        return num1 * num2;
    };
    Calculator1.prototype.mod = function (num1, num2) {
        return num1 % num2;
    };
    return Calculator1;
}());
exports.default = Calculator1;
