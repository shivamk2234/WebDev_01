let dc_heroes=["superman","batman"];
let marvel_heroes=["thor","ironman","spiderman"];
let indian_heroes=["flying jatt","krrish","kid krrish"]

marvel_heroes.push(dc_heroes);//push add at the end and make it a subarray
console.log(marvel_heroes);

marvel_heroes.pop();//pop delete from the end
console.log(marvel_heroes);

console.log(marvel_heroes.toString());///tostring() covert the array into string

let heroes =marvel_heroes.concat(dc_heroes,indian_heroes);///add multiple arrays and return also
console.log(heroes);

marvel_heroes.unshift("antman","loki");///unshift add the items in first
console.log(marvel_heroes);

marvel_heroes.shift();//shift delete the first item
console.log(marvel_heroes);

console.log(marvel_heroes.slice(1,3));///slice slect the the indices item and also last index is non printable

console.log(marvel_heroes.splice(2,3,1001));//// splice(started item,deletion item from started item,add the item from the started item)
console.log(marvel_heroes);

