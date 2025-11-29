let main = document.querySelectorAll("main");
console.log(main);
main[0].style.color='red';
// main[0].style.backgroundColor='blue'
main[0].classList.toggle("dark")
let img = document.querySelectorAll("img");
img[0].setAttribute("src","background.jpeg")
var aura=0;
function increase(){
    console.log("aura1");
    aura--;
    console.log(aura);
    
    
}
