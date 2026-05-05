export default function Array(){

// tuples 
const users:[string, number, string] = ["Ronald Royales", 50, "rroyales@"]; 

// important destructuring 
// unpack, skipping, swapping
//umpack
// [a,v,f] = array(1,2,3)
// skipping
// [a, , f] = array(1,2)
// rest of array
// [a, ...v] = array(1,2,3,4,5,6);


// Array destructuring
// main use is unpacking array values into multiple variables
const unpack = () => { 
    const colors = ["red", "white", "blue"];
    const [a,b,c] = colors;
    console.log(`b color is ${b}`)
}

unpack();
// basic
const [ad,bd] = [1,2];
console.log(ad, bd);
//skipping
const [x, , y] = [1,2,3];
console.log(`skipping ${x},${y}`);
// Rest
const [d, ...rest] = [1,2,3,4,5];
console.log(rest, d);
//swapping
const swapped = () => {
    let x = "with different types";
    let y = 2;
    [x, y] = [y, x]; // x=2, y=1
    console.log(`swapped ${y}`)
}
swapped();
    return(<>
    <h1>Array</h1>
    </>)
}