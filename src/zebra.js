var Zebra = /** @class */ (function () {
    function Zebra() {
    }
    Zebra.prototype.trot = function () {
        // ... 
        console.log(' Zebra trot');
    };
    return Zebra;
}());
var Poodle = /** @class */ (function () {
    function Poodle() {
    }
    Poodle.prototype.trot = function () {
        // ...
        console.log('Poodle trot');
    };
    return Poodle;
}());
function ambleAround(animal) {
    animal.trot();
}
var zebra = new Zebra;
var poodle = new Poodle;
ambleAround(zebra); // OK
ambleAround(poodle); // OK
