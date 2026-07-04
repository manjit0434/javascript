 //polymorphism

 class Animal
             {
                sound()
                {
                    console.log("Animal Sound")
                }
             }
class cat extends Animal
            {
                sound()
                {
                    console.log("Meow")

                }
            }
const c1=new cat();
const c2=new Animal()
c1.sound()
c2.sound()


