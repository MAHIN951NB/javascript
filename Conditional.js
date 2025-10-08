//Nested if else conditions with logical operator
var name = `Md Eftikhar`;
var id =20;
var gpu = `rtx 2060 super`
var cpu_gen = 5;
if(typeof name === `string` && typeof id === `string`){
    if(name === `Md Eftikhar` && id === `22-47635-2`){
    if(gpu.trim() === `rtx 2060 super`){
        console.log(`wow bro have mid budget gpu`);
    }
    else{
        console.log(`i dont have gpu but i have a powerful cpu`);
    }
}
else if(cpu_gen === 5|| cpu_gen == `5`){
    console.log(`ive a mid range processor`);
}
else{
    console.log(`i dont have a pc`);
}
}
else{
    console.log(`name and id must be in string format`);
}




//=========END============
//CODE BY MD EFTIKHAR [MAHI]