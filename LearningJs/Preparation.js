
// Reversing an integer
let number = "1987";
let val = number;
let rev = 0;

while (val != 0) {
    let rem = val % 10;

    rev = (rev * 10) + rem;
    val = Math.floor(val / 10);
}

console.log(rev);

// Remove dup and sort - without inbuild functions

let ar = [1, 2, 23, 4, 54, 6, 43, 2, 1, 43];
let res = [];
let index = 0;

for (let i = 0; i < ar.length; i++) {

    let found = false;

    for (let j = 0; j < i; j++) {

        if (ar[i] == ar[j]) {
            found = true;
            break;
        }
    }

    if (found == false) {
        res[index] = ar[i];
        index++;
    }
}

console.log(res);

for (let j = 0; j < res.length; j++) {
    for (let k = j + 1; k < res.length; k++) {
        if (res[j] > res[k]) {
            let temp = res[j];
            res[j] = res[k];
            res[k] = temp;
        }
    }
}

console.log(res);

// Find whether a number is positive, negative, or zero.

let num = "-1";

if (num > 0) {
    console.log("is positive");
} else if (num < 0) {
    console.log("is negarive");
} else {
    console.log("is zero");
}

//  Swap two numbers without using a third variable.

let a = 100;
let b = 20;

a = a + b;
b = a - b;
a = a - b;
console.log(`${a}, ${b}`);

//Find the largest of three numbers.

let max = res[0];

for (let i = 0; i < ar.length; i++) {

    if (res[i] > max) {
        max = res[i];
    }
}
console.log(max)

//Print the Fibonacci series up to N terms.

let first = 0;
let second = 1;
let third = "";

for (let i = 0; i < 4; i++) {

    third = first + second;
    console.log(third);

    first = second;
    second = third;
}

//Print prime NUmber.

for (let i = 1; i < 10; i++) {
    let count = 0;
    for (let j = 1; j <= i; j++) {
        if (i % j == 0) {
            count++;
        }
    }
    if (count == 2) {
        console.log(`is prime ${i}`);
    } else {
        console.log(`is not prime ${i}`);
    }
}

//Find the frequency of each character in a string.

const freq = "testing test";

for (let i = 0; i < freq.length; i++) {
    let cnt = 0;

    for (let k = 0; k < freq.length; k++) {

        if (freq[i] == freq[k]) {
            cnt++;
        }

    }
    let isfound = false;
    for (let k = 0; k < i; k++) {
        if (freq[i] == freq[k]) {
            isfound = true;
            break;
        }

    }
    if (isfound == false) {
        console.log(cnt + " " + freq[i])

    }
}

// Remove duplicate characters from a string.

const rdup = "testing test";

let ndup = "";

for (let i = 0; i < rdup.length; i++) {

    let found = false;

    for (let j = 0; j < i; j++) {

        if (rdup[i] === rdup[j]) {
            found = true;
            break;

        }
    }
    if (!found) {

        ndup = ndup + rdup[i];
    }
}

console.log(ndup);

// Find the first non-repeated character.

const nonrep = "testing";

for (let i = 0; i < nonrep.length; i++) {
    let count = 0;
    for (let j = 0; j < nonrep.length; j++) {

        if (nonrep[i] == nonrep[j]) {

            count++;

        }
    }

    if (count === 1) {
        console.log(nonrep[i]);
        break;
    }

}

//Find the first repeated character.

const r = "uomation";

for (let i = 0; i < r.length; i++) {
    let count = 0;
    for (let j = 0; j < r.length; j++) {

        if (r[i] === r[j]) {
            count++;
        }
    }

    if (count > 1) {
        console.log(r[i]);
        break;
    }

}

//11. Find the second-largest element in an array.

let ary = [1, 11, 23, 2, 3, 6, 4, 8, 68, 34, 4];
let fst = -Infinity;
let scd = -Infinity;

for (let i = 0; i < ary.length; i++) {
    if (fst < ary[i]) {

        scd = fst;
        fst = ary[i];

    } else if (scd < ary[i] && fst != ary[i]) {
        scd = ary[i];
    }
}


console.log(scd);

//Sort an array without using sort().

for (let i = 0; i < ary.length; i++) {

    for (let j = i + 1; j < ary.length; j++) {

        if (ary[i] > ary[j]) {

            let temp = ary[i];
            ary[i] = ary[j];
            ary[j] = temp;
        }

    }

}

console.log(ary)

//Remove duplicate elements from an array.

let arydup = [1, 11, 23, 2, 3, 6, 4, 8, 68, 34, 4, 2, 3, 4];

let aryndup = [];
let indx = 0;

for (let i = 0; i < arydup.length; i++) {

    let found = false;

    for (let j = 0; j < i; j++) {

        if (arydup[i] === arydup[j]) {
            found = true;
            break;
        }

    }
    if (!found) {
        aryndup[indx] = arydup[i];
        indx++;
    }

}

console.log(aryndup)

//Find the missing number in an array from 1 to N.

const ay = [1, 2, 4, 5, 6];
let n = 6;
let act = 0;
let exp = n * (n + 1) / 2;

for (let j = 0; j < ay.length; j++) {

    act = act + ay[j];
}

console.log(exp - act);

//Find duplicate elements in an array.

let ardup = [1, 11, 23, 2, 3, 6, 4, 8, 68, 34, 4, 2, 3, 4];

for (let j = 0; j < ardup.length; j++) {

    let count = 0;

    for (let k = 0; k < ardup.length; k++) {

        if (ardup[j] === ardup[k]) {

            count++;

        }
    }

    if (count > 1) {
        console.log(ardup[j])
    }

}


//Move all zeros to the end of an array.

let z = [1, 11, 23, 2, 3, 0, 6, 4, 0, 0, 8, 68, 34, 4, 2, 3, 4];

let anz = []; 
let ind = 0;


for (let k = 0; k < z.length; k++) {

    if (z[k] != 0) {
        anz[ind] = z[k];
        ind++;
    }

}

for (let k = 0; k < z.length; k++) {

    if(z.length>anz.length){
        anz[ind]=0;
        ind++;
    }
}

console.log(anz)


const vals= "Automation testing";

let map=new Map();

for(let a=0;a<vals.length;a++){

    if(map.has(vals[a])){
        map.set(vals[a],map.get(vals[a])+1);
    }else{
         map.set(vals[a],1);
    }
}

for(let [key, values] of map){
    console.log(` Key ${key} and its value- ${values}`);
}

const ars=[2,4,3,4,54,6,45,76,45];

const st = [...new Set(ars)];

console.log(st)

for(let i=0;i<st.length;i++){
for(let j=i+1;j<st.length;j++){
    if(st[i]>st[j]){
        let temp=st[i];
        st[i]=st[j];
        st[j]=temp;
    }
}}

console.log(st)

// const XLSX = require('xlsx');

// const workbook = XLSX.readFile(
//     "C:\\Learning-Playwright-Js\\Integer_Slate.xlsx"
// );

// const sheet = workbook.Sheets["Test Cases"];

// const alldatas = XLSX.utils.sheet_to_json(sheet);

// const testcase = alldatas.find(
//     row => row['Test Case ID'] === 'TC_PUB_001'
// );

// const testdata = testcase['Test Data'];

// const tstdata = {};

// testdata.split(',').forEach(item => {

//     const [key, ...values] = item.split(':');

//     if (key && values.length) {
//         tstdata[key.trim()] = values.join(':').trim();
//     }
// });

// console.log(tstdata);


//Write code to update the code actual and status 


// // import * as XLSX from 'xlsx';

// // export function updateTestResult(testCaseId, actualResult, status) {

// //     const filePath = './test-data/TestCases.xlsx';

// //     // Read Excel file
// //     const workbook = XLSX.readFile(filePath);

// //     // Get worksheet
// //     const sheet = workbook.Sheets[workbook.SheetNames[0]];

// //     // Convert Excel data into array
// //     const data = XLSX.utils.sheet_to_json(sheet, { header: 1 });

// //     // Find column indexes
// //     const headers = data[0];

// //     const idCol = headers.indexOf('Test Case ID');
// //     const actualCol = headers.indexOf('Actual Result');
// //     const statusCol = headers.indexOf('Status');

// //     // Find matching Test Case ID
// //     const rowIndex = data.findIndex(
// //         (row, index) => index > 0 && row[idCol] === testCaseId
// //     );

// //     if (rowIndex === -1) {
// //         throw new Error(`Test Case ID ${testCaseId} not found`);
// //     }

// //     // Update Actual Result
// //     const actualCell = XLSX.utils.encode_cell({
// //         r: rowIndex,
// //         c: actualCol
// //     });

// //     sheet[actualCell] = { t: 's', v: actualResult };

// //     // Update Status
// //     const statusCell = XLSX.utils.encode_cell({
// //         r: rowIndex,
// //         c: statusCol
// //     });

// //     sheet[statusCell] = { t: 's', v: status };

// //     // Save updated Excel file
// //     XLSX.writeFile(workbook, filePath);

// //     console.log(`${testCaseId} updated successfully: ${status}`);
// }


// Remove spaces without replace()

let l = "Automa ^&^%123tion";

let answer="";

for(let i=0;i<l.length;i++){

    if(l[i]!=' '){
answer=answer+l[i];
    }
}

console.log(answer);

console.log(l.replace(/[^a-zA-Z0-9]/g,""));
let str = "Hello World, JavaScript  and Java";

let w=str.replace(/\s/g,"");

console.log(w)


let wrds =str.replace("and",",");

let all =wrds.split(",");
let count=1;

for(let wd of all){
    if(count==1){
        count++;
console.log(wd);
    }else{
        console.log("Hello "+wd);
    }
    
}

