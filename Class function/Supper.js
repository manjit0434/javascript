//Super method 



class Mobile
            {
                constructor()
                {
                    this.name="Manjit",
                    this.M="7680056940"
                }
            }
class childmobile extends Mobile
{
     constructor(name,M)
     {
        super()
        this.Roll="123"
     }

}    
var Child=new childmobile()
var Parent=new Mobile()
console.log("Parent:",Child.name,Child.M)
console.log("child ",Child.Roll)