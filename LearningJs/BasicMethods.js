console.log("Hello World");

//------------

let name = ["test", "123"];
//name.push("newName");
//console.log(name)
// name.unshift("firstName");
// console.log(name)
name.pop();
console.log(name);
// name.shift();
// console.log(name);

// reverse words on sentence
const nm = "Testing Learning JavaScript";
let wd = "";

const val = nm.split(" ");

for (let i = val.length - 1; i >= 0; i--) {
    let rev = "";
    for (let j = val[i].length - 1; j >= 0; j--) {
        rev = rev + val[i][j];
    }

    wd = wd + rev + " ";
}

console.log(wd);

console.log("------------------------------------");

let count = 0;
for (let i = 0; i < nm.length; i++) {
    count++;
}

console.log(nm.length);

console.log("------------------------------------");

const mp = new Map();

for (const ch of nm) {
    if (mp.has(ch)) {
        mp.set(ch, mp.get(ch) + 1);
    } else {
        mp.set(ch, 1);
    }
}

for (const [key, value] of mp) {

    if (value > 1) {
        console.log(`${key} is unique`);
    } else {
        console.log(`${key} is not unique`);
    }

}

console.log("------------------------------------");

let un = "testing";

for (const ch of un) {
    if (ch == 'a' || ch == 'e' || ch == 'i' || ch == 'o' || ch == 'u') {
        console.log(`${ch} is vowel`);
    }
}

console.log("------------------------------------");


let numbers = [50, 50, 50, 70, 10, 20, 60, 90];

let first = -Infinity;
let second = -Infinity;
let third = -Infinity;

for (const n of numbers) {

    if (n > first) {
        third = second;
        second = first;
        first = n;

    } else if (n > second && n !== first) {

        second = n;

    } else if (n > third && n !== first && n !== second) {
        third = n;
    }
}

console.log("Third largest: " + third);
let max = numbers[0];

for (const num of numbers) {

    if (num > max) {
        max = num;
    }
}
console.log("Maximun value: " + max);

// let min =numbers[0];

// for(const nm of numbers){

//     if(nm<min){
//         min=nm;
//     }
// }

// console.log("Minimun value: "+min);


// let numn = [10, 30, 2, 2, 4, 5];

// let abc = numn[0];

// for (const n of numn) {

//     if (n > abc) {

//         let temp = n;

//         n = abc;

//         abc = temp;
//     }
//     }

// console.log("sort value: "+numn);

const ary = [1, 2, 3];
const ary1 = [1, 3]

for (let i = 0; i < ary.length; i++) {

    if (ary[i] == ary1[i]) {
        console.log(ary[i] );
    } else {
       
    }
}

let n=10;
let nn=[1,2,3,4,5,6,7,9,10];
let act=0;

for (let i = 0; i < nn.length; i++) {
    act=act+nn[i];
}

let exp = (n*(n+1))/2;

console.log("Missing number is: "+(exp-act));
let a;
console.log(a);
a = 10;

 const t = function add(a, b) {
    return a + b;
}

console.log(t(10, 20));

const ttt= (a,b)=>{
    return a-b;
}

console.log(ttt(20,10));