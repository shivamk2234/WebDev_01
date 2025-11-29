
let x=90;
// console.log(y);
//y is not found

function sum(){
  console.log(y);//undefined
  
    if(true){
    var y=9;
    }
    
    x++;
    console.log(y);//9
    
}
sum();
console.log(x);//91
console.log(y);//not defined