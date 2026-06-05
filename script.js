class Planet {

    constructor(naam,info){// a special method that helps ro construct any object
        this.name = naam;// attributes/states/properties
        this.fact = info;// attributes/states/properties
    }
    describe(){ // method: a function inside a class
        return`${this.name} : ${this.fact}`;
    }
}

function ShowPlanet(){
    let p1 = new Planet("Earth","Only Planet with Lives")
    let p2 = new Planet("Mars", "Knows as the Red Planet")
    let p3 = new Planet("Saturn", "Has a special ICE ring around")

    document.getElementById("1").innerHTML = "<div class='card'><div class='planet-name'>"+p1.name+"</div>"+
    "<div class='planet-fact'>"+p1.describe()+"</div></div>"

    document.getElementById("2").innerHTML = "<div class='card'><div class='planet-name'>" + p2.name + "</div>"+
    "<div class='planet-fact'>" + p2.describe() + "</div></div>"

    document.getElementById("3").innerHTML = "<div class='card'><div class='planet-name'>" + p3.name + "</div>"+
    "<div class='planet-fact'>" + p3.describe() + "</div></div>"

}
