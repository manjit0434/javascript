//object literal

var fees=
{
    Manjit:100, //addt property
    Gunja:200,
    Total:function()
    {
        return 100+200
    }
};

document.write(fees.Manjit)
console.log(fees.sona)

// add property

fees.sona=600;


document.write(fees.sona)
console.log(fees.sona)
console.log(fees)

//delete property

delete fees.sona
console.log(fees)
console.log(fees.sona)
