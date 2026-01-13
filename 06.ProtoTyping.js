

let Person = {
    greet : function(){
        console.log("Hello!");
    }
};

let user={
    name:"Hritik Raushan"
}

user.__proto__=Person;
user.greet();