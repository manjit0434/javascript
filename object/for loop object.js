// object literal

var fees=
{
    Manjit:100,
    Sona:120,
    Gunja:130,
    Total:function()
    {
        return 100+120+130
    }
}

//for lop

for(var space in fees)
{

    console.log([space])
    console.log(Total())
}