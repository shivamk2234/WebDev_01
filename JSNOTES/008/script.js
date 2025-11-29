let arr=[38,39,4,66,49,33,22];
for(let a of arr){
    console.log(a);
}
for(let i in arr){
    console.log(i , arr[i]);
}
arr.forEach((Element,index,arr)=>{
    console.log(2*Element,index,2*arr);
    
}
)