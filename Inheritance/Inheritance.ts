class BMW{
    make:string;
    model:string;
    year:number;

    constructor(make:string,model:string,year:number){
        this.make = make;
        this.model = model;
        this.year = year;
    }

    commonEngineFunc(){
        console.log("Common Func");
    }

    start(){
        console.log("Start");
    }

    stop(){
        console.log("Stop");
    }
}


class threeSeries extends BMW{
    cruiseControlEnabled:boolean;

    constructor(make:string,model:string,year:number,cruiseEnable:boolean){
        super(make,model,year);
        this.cruiseControlEnabled = cruiseEnable;
    }

    //method overriding
    start(){
        console.log("Button Start");
    }

    stop(){
        console.log("Button Stop");
    }
}

class fiveSeries extends BMW{
    parkingAssit:boolean;

    constructor(make:string,model:string,year:number,parkAssit:boolean){
        super(make,model,year);
        this.parkingAssit =  parkAssit;
    }

    //method overriding
    start(){
        console.log("Remote Start");
    }

    stop(){
        console.log("Remote Stop");
    }
}

var Series3 = new threeSeries("BMW","328i",2020,false);
var Series5 = new fiveSeries("BMW","528i",2022,false);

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