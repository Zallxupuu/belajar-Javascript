//function declaration
function jumlahDuaBilangan(a,b){ // (a,b) adalah parameter
    var total;
    total = a + b;

    return total;
}

//function expression
var jumlahDuaBilangan = function(a,b){ //DIBUAT DIDALAM SEBUAH VARIABEL
    var total;
    total = a + b;

    return total;
}

console.log(jumlahDuaBilangan(5,5)) // (5,5) adalah argumen

