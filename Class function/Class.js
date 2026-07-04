// normal class
/*
var mobile=function()
{

    this.model="Sumsung"
}


var n= new mobile()
console.log(n.model)*/


function mobile(name,price)
{

    this.model=name
    this.rate=price

    this.total=function()
    {
        return this.model + this.rate
    }
}

var Nokia=new mobile("manjit",120,12345)
console.log(Nokia.model)
console.log(Nokia.rate)
 

Nokia.color="white"
console.log(Nokia.color)
//propotyp member 
mobile.prototype.color="Red"

console.log()