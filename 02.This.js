//clASS
class Person{
    //must have one constructor if not create an empty one
    // constructor carries the properties of class

    constructor(name,email,password,mobile){
        this.name=name;
        this.email=email;
        this.password=password;
        this.mobile=mobile;
    }
    sayHello(){
        console.log("Hello! "+ this.name);
    }
    printDetails(){
        console.log("Email: "+ this.email);
        console.log("Password: "+this.password);
        console.log("Mobile: "+this.mobile);
    }
}
//object
let user1=new Person("Hritik","hritikraushan7739844903@gmail.com","Hritik@123",7739844903);
user1.sayHello();
user1.printDetails();