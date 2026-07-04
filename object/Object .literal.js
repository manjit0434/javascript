
const fees=  //object literal
{
}
// property 
fees["manjit"]=100
fees["Sona"]=200

console.log(fees.manjit)
console.log(fees.Sona)

//Method object

fees["total"]=function() 
{
    return(100+200+300)
}
console.log(fees.total())
document.write(fees.Sona)
document.write(fees.manjit)
document.write(fees.total())