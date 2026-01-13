function Animal(name){
    this.name=name;
}

Animal.prototype.eat= function(){
    console.log(this.name + "is eating")
}
function Dog(name,sound){
    Animal.call(this,name);
    this.sound=sound;
}
Dog.prototype=Object.create(Animal.prototype)

Dog.prototype.constructor=Dog;
Dog.prototype.bark=function(){
    console.log(this.name+ "Says "+this.sound);
};
let dog1=new Dog("Buddy","Woof Woof");
dog1.eat();
dog1.bark();