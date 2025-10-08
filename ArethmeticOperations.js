//Arethmetic Operations and Type Convertions
var x,y;
x=20;
y=20;
var fake =`20`;

var z = x+y;
console.log(z);

console.log(x+fake);
console.log(x-fake);
console.log(x/fake);
console.log(x*fake);

var y=x+fake;
console.log(y,typeof y);

fake = parseInt(fake);//for decimal use ParseFloat
y=x+fake;
console.log(y,typeof y);

var v=`20`;
v+=1;
v=Number(v);
console.log(v,typeof v);


y++;
y--;
y+=2;
y=y+2;
y-=2;
y/=3;
y*=2;
console.log(y);


var c= 20.227;
//var b = c.toFixed(1);
c = c.toFixed(1);
console.log(c);



//=========END============
//CODE BY MD EFTIKHAR [MAHI]


