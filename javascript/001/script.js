// let main = document.querySelector("main");
// let arr = [12, 38, 47, 84, 93];
// // main.innerHTML = arr
//   .map((Element) => {
//     return;
//     `<section>
//     <h1>percentage:${Element}</h1>
//     <p>msot</p>
//     </section>`;
//   })
//   .join("");
let studentarraydata = [
    {
        fname: "depesh singh",
        age: 21,
        school: "ogs dehradun",
        profile_image: "......",
        payment_hostel: "unpaid",
        percentage: "55%"
    },
    {
        fname: "shivam kumar",
        age: 20,
        school: "APS",
        college: "MSOT",
        profile_image: ".......",
        hostel: "unpaid",
        percentage: "80%"  // made it a string
    }
];

let main = document.querySelector("main");

main.innerHTML = studentarraydata.map((Element) => {
    return `
    <section>
        <h2>${Element.fname}</h2>
        <p>Age: ${Element.age}</p>
        <p>School: ${Element.school}</p>
        <p>Percentage: ${Element.percentage}</p>
    </section>
    `;
}).join("");