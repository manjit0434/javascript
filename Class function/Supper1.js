//Super class


class Father
{


    constructor()
    {

        this.Money=1000
    }

    showmony()
    {
        return this.Money
    }
}

class Son extends Father
{

    showmony()
    {

        return ""
    }

}