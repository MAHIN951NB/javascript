//While Loop
window.alert(`hello`);
//EXAMPLE-01;
/*while(true){
    //console.log(`true);
}*/

//EXAMPLE--02;

var user = `mahi`;
var password = 123;
var password2 = 555;

var flag = false;

while(!flag){
    let check_user = window.prompt(`whats your name`);
    let check_password = window.prompt(`enter password`);

    check_password = Number (check_password);

    if((check_user === user) && (check_password === password || check_password === password2)){
        console.log(`hello ${check_user} you logged in successfully`);
        flag = true;
    }
    else{
        console.log(`not correct information`);
        break;
    }
}
console.log(`loop escaped`);

//=========END============
//CODE BY MD EFTIKHAR [MAHI]


