//For Loop
//EX-01;
for(let i=0;i<10;i++){
    console.log(`counting`,i);
}
console.log(`counting finished`);

//EX--02;

var arr=[`one`,`two`,`three`];
for(let i=0;i<arr.length;i++){
    console.log(arr[i]);
}

//EX--03;

for(let i=0;i<10;i+=2){
    console.log(`counting`,i);
}

//EX-04;
var arr=[1,2,3,4,5,6,7,8,9];
for(const result of arr){
    if(result % 2 === 0){
        if(result === 4){
            console.log(`skipped ${result}`);
            continue;
        }
        console.log(`even numbers are ${result}`);
    }
    else{
        if(result === 9){
            break;
        }
        console.log(`odd numbers are ${result}`);
    }
}

//EX-05;
var count= 0;
for(let i=0;i<10;i++){
    count = count + i;
    //console.log(count);
}
console.log(`Total of sum ${count}`);




//=========END============
//CODE BY MD EFTIKHAR [MAHI]