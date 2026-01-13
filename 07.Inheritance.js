function Person(name){
    this.name=name;
}
Person.prototype.sayHello=function(){
    console.log("Hello! "+this.name);
}
let p1=new Person("Hritik Raushan");
p1.sayHello();
// Here method is Shared Among All the object