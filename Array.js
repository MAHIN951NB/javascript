//Array taversal add,update,access,delete,sort,reverse
var numberic =[1,2,3,4,5];
var chars =[`akib`,`rakib`,`sakib`];
var mixed =[`akib`,`rakib`,1,2,`sakib`]; //not recommended;
var problem =[1,7,2,3,6,22,33];

console.log(numberic);
console.log(numberic[0]);
numberic[0]=99;
console.log(numberic[0]);
numberic.push(100);
numberic.push(200,300);
numberic.pop();
numberic.shift();
numberic.unshift(100,200);
console.log(numberic);
console.log(chars.indexOf(`sakib`));
console.log(chars.includes(`akib`));
console.log(typeof mixed);
console.log(typeof mixed[2],`and`,typeof mixed[0]);
console.log(Array.isArray(mixed));

//Method 1[array traversal]

/*for(let i=0; i<numberic.length;i++){
    console.log(numberic[i]);
}*/

//Method 2 [array traversal]
for(const result of numberic){
    console.log(result);
}

//reference array
var z=[];
z=numberic;
console.log(`numberic:`,numberic);
console.log(`z:`,z);
z.pop();
console.log(`numberic:`,numberic);
console.log(`z:`,z);

//new array creation from existing array
/*var noref_arr = [];
for(const newarr of numberic){
    noref_arr.push(newarr); //use unshift instead of shift to reverse an array
}
console.log(`new arr`,noref_arr);
console.log(`old array`,z);
noref_arr.pop();
console.log(`after pop`);
console.log(`new arr`,noref_arr);
console.log(`old array`,z);*/

//sorting array

numberic.sort();
console.log(`sorted array`,numberic);

problem.sort();
console.log(`problemetic sort`,problem);
console.log(`fixed problemetic array`);
problem.sort(function(a,b){return a-b});
console.log(problem);


//remove element from array
var index = chars.indexOf(`akib`);
//console.log(index);
if(index !== -1){
    chars.splice(index,1);
}
console.log(chars);

//challenge:[do by yourself with help of loop,array,conditions and string methods andfunction];
//1.find even and odd number from and array;
//2.count total array elements
//3.find odd number from an array then find the avg of that array
//4.find min or max number from an array without using sort method
//5.multiply all array element by 2;
//6.no duplicate entry in a array
//7.array search

//=========END============
//CODE BY MD EFTIKHAR [MAHI]



