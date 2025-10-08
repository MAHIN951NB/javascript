
//Array of Objects
var student = [
    { name: `mahi`, id: `22-47635-2`, like: [`video games`, `turkish series`] },
    { name: `Ana De Armas`, id: `22-xxxxx-2`, like: [`bad games`, `action series`] }
];
/*console.log(student);
console.log(student[0]);
console.log(student[0].name);
console.log(student[1].like[0]);

student[0].name = `Mahi`;
console.log(student);
//console.log(student.name);*/

//get a specefic property

/*for(const result of student){
    //console.log(result);
    console.log(`name:`,result.name);
}*/

//Challenge:
//1.Generate a gmailid for both students different conditions base on there id [chatgpt]

//ANS:

for (const gmail of student) {
    if (gmail.id === `22-427635-2` || gmail.id === `22-xx2xxx-2`) {
        if (gmail.id === `22-47635-2`) {
            console.log(`student name`, gmail.name);
            let generated_gmail = gmail.name + "" + gmail.id + `@gmail.com`;
            console.log(`generated gmail for ${gmail.name}:`, generated_gmail);
        }
        if (gmail.id === `22-xxxxx-2`) {
            console.log(`student name`, gmail.name);
            let generated_gmail = gmail.name + "" + gmail.id + `@gmail.com`;
            console.log(`generated gmail for ${gmail.name}:`, generated_gmail);
        }
        else{
            "";
        }
    }
    else{
        break;
    }
}



//=========END============
//CODE BY MD EFTIKHAR [MAHI]
