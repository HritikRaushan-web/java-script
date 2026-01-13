console.log(this);

console.log(this);

function show(){
    console.log(this);
}
show();
let user={
    name:"Hritik Raushan",
    greet: function(){
        console.log(this.name);
    }
};
user.greet();

let user1={
name: "Hritik Raushan",
greet:()=>{
    console.log(this.name);
}
}
user1.greet();