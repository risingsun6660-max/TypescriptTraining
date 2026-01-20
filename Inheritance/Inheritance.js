var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var BMW = /** @class */ (function () {
    function BMW(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    BMW.prototype.commonEngineFunc = function () {
        console.log("Common Func");
    };
    BMW.prototype.start = function () {
        console.log("Start");
    };
    BMW.prototype.stop = function () {
        console.log("Stop");
    };
    return BMW;
}());
var threeSeries = /** @class */ (function (_super) {
    __extends(threeSeries, _super);
    function threeSeries(make, model, year, cruiseEnable) {
        var _this = _super.call(this, make, model, year) || this;
        _this.cruiseControlEnabled = cruiseEnable;
        return _this;
    }
    //method overriding
    threeSeries.prototype.start = function () {
        console.log("Button Start");
    };
    threeSeries.prototype.stop = function () {
        console.log("Button Stop");
    };
    return threeSeries;
}(BMW));
var fiveSeries = /** @class */ (function (_super) {
    __extends(fiveSeries, _super);
    function fiveSeries(make, model, year, parkAssit) {
        var _this = _super.call(this, make, model, year) || this;
        _this.parkingAssit = parkAssit;
        return _this;
    }
    //method overriding
    fiveSeries.prototype.start = function () {
        console.log("Remote Start");
    };
    fiveSeries.prototype.stop = function () {
        console.log("Remote Stop");
    };
    return fiveSeries;
}(BMW));
var Series3 = new threeSeries("BMW", "328i", 2020, false);
var Series5 = new fiveSeries("BMW", "528i", 2022, false);
console.log(Series3.make);
console.log(Series3.model);
console.log(Series3.year);
console.log(Series3.cruiseControlEnabled);
Series3.commonEngineFunc();
Series3.start();
Series3.stop();
console.log(Series5.make);
console.log(Series5.model);
console.log(Series5.year);
console.log(Series5.parkingAssit);
Series5.commonEngineFunc();
Series5.start();
Series5.stop();
