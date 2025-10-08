//String Methods
/*var user = ` MD Eftikhar`;
console.log(user);
console.log(user.trim());
console.log(user.length);
console.log(user.toLowerCase());
console.log(user.toUpperCase());
console.log(user.indexOf(`E`));
console.log(user.charAt(0));
console.log(user.trim()+user.charAt(0));
console.log(user.repeat(2));
console.log(user.includes(`v`));
console.log(user.startsWith(""));
console.log(user.endsWith(`r`));
console.log(user.endsWith(`R`));
console.log(user.replace(`M`,`C`));
console.log(user.replaceAll(`C`,"M"));
console.log(user.slice(1,5));

console.log(user[1]);
user[1]=`e`// wont work czstring is immutable
console.log(user[1]);*/

//challenge:
//1.write code that converts md eFTIKHAR into Md Eftikhar

//ANS: 
var bro = `sANjida mAHbUb`;
var bro1 = bro.charAt(0).toUpperCase();
var bro2 = bro.slice(1,bro.indexOf(" "));
bro2 = bro2.toLowerCase();
var bro3 = bro.charAt(bro.indexOf(" ")+1);
var bro4 = bro3.toUpperCase();
var bro5 = bro.slice(bro.indexOf(" ")+2);
var bro6 = bro5.toLowerCase();
var final = bro1+bro2+" "+bro4+bro6;
final = final.trim();

console.log(bro);
console.log(`converted into`);
console.log(final);

//String to array conversion;

var username = `mahi`;
username = username.split("");
console.log(username,typeof username,Array.isArray(username));

//array to string;

username = username.join("");
console.log(username,typeof username);


//=========END============
//CODE BY MD EFTIKHAR [MAHI]