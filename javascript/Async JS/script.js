// function banking(){
//     //login
//     //balance check
//     //transfer
//     //
//     //
//     //transfer
//     //
// }

async function DataFetching() {
    try{
        let response = await fetch("https://fakestoreapi.com/products");
        let data = await response.json();
        console.log(data);
    }

    catch(error){
        console.log(error);
        console.log("thik kr bsdk");
    }
}

DataFetching()
