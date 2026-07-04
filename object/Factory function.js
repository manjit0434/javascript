// factory function


/*function Mobile()
{
    return{
        Model:"Thar ",
        price:function()
        {
            return " price :3000"
        }
    }
}

var Car=Mobile()
document.write("Model:",Car.Model,Car.price())
*/
// pass parameter

function Mobile([name,r])
{
    return{

        Model:name,
        price:r
       // price:function()
        //{
          //  return("Thar")
        //}
        
    }
}
var Car=Mobile(["car",300])

document.write("Care name",Car.Model,Car.price)
