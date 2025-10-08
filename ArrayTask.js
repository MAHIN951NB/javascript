//TASK:01
/*
function oddarray(arr){
    var newodd =[];
    var neweven =[];
    for(const result of arr){
        if(result % 2 !== 0){
            newodd.push(result);
        }
        if(result % 2 === 0){
           neweven.push(result);
        }
    }
    let count = 0;
    for(const result2 of newodd){
        count = count + result2;
    }
    let size = newodd.length;
    let avg =count / size;
       
    var z = Math.max(...neweven);
    var v = Math.min(...neweven);

    console.log(`Avg of The Array Is`,avg);
    console.log(`Array Element Count`,count);
    console.log(`New Even Array ${neweven}`);
    console.log(`New Odd Array ${newodd}`);
    console.log(`Max Number in Even Array`,z);
    console.log(`Max Number in Even Array`,v);
}

var arr = [1,2,3,4,5,6,7];
oddarray(arr);
*/

//TASK:02;

function manual(arr2){
   // console.log(arr2);
   let max = arr2[0];
    for(const i of arr2){
        if(i > max){
            max = i;
        }
    }
    console.log(`Max Array Value in Manual Way`,max);
    
}
var arr2 = [1,4,9,99,78,990];
manual(arr2);

//TASK:03;

function duplicate(arr3){
    var new2 =[];
    for(const counting of arr3){
       // console.log(counting.length);
       if(new2.includes(counting) === false){
         new2.push(counting);
       }
    }
    console.log(`duplicate entry`,arr3)
    console.log(`no duplicate entry`,new2);

}
var arr3=[`mahi`,`mahi`,6,7,6,`rahi`,`rahiii`];
duplicate(arr3);

//TASK:04;
var arr6 =[];
function search(arr4) {
    let found = false;
    for (let i of arr4) {
        if (i.includes('mahi')) {
            console.log(i,`is in the array`);
            found = true;
        }
    }
    if (!found) {
        console.log('Not Found');
    }
}

var arr4 =[`mahi`,`rakib`,`sakib`]
search(arr4);

//=========END============
//CODE BY MD EFTIKHAR [MAHI]

