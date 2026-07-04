//object literal

const fees=
{
    Manjit:100,
    Gunja:200,
    total:function()
    {
        return 100+300
    }
};

document.write(fees.total());
    
    

//document.write(fees.total());

//Object method
/*fees.total=function()
{
    return this.Manjit
}

document.write(fees.total());
document.write("object")
document.write("Manjit fee=",fees.Manjit)
document.write("Gunja=",fees.Gunja)
document.write("Total",fees.total());*/
