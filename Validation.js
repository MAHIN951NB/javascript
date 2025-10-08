//User Validation Without Using DOM
var user = `mahimahi`;
var password = 12345678;
var gmail = `mahi123@gmail.com`;
var check = false;
var check_length = user.length;


if(typeof user === `string`){
    if(user === "" || user === null){
        console.log(`Username Cant Be Empty`);
    }
    if((check_length > 0 && check_length >=8)){
        if(check_length>20){
           console.log(`Maximum User Length Cant be More Than 20`);     
        }
    }
    else{
        console.log(`username cant be less then 8`);
    }
    if(user.toLowerCase() === `mahimahi`){
        console.log(`50% Complete`);
        check = true;
    }
    else{
        console.log(`username did not matched`);
    }
}


if(typeof password === `number` && check === true){
    var str_lngth = password.toString().length;
    if(str_lngth === "" || str_lngth === null){
        console.log(`password cant be empty`);
    }
    if((str_lngth > 0 && str_lngth >=8)){
        if(str_lngth>20){
           console.log(`Maximum Password Length Cant be More Than 20`);     
        }
    }
    else{
        console.log(`Password cant be less then 8`);
    }
    if(password === 12345678){
        console.log(`80% Complete`);
    }
    else{
      console.log(`wrong password`);
      check=false;
    }
}




if(gmail === "" || gmail ===null){
    console.log(`gmail can be empty`);
}
if(gmail === `mahi123@gmail.com` && gmail.endsWith(`mahi123@gmail.com`) && check === true){
    console.log(`100% Complete`);
    window.alert(`Hello ${user} YouSuccessFully Loged in`);
}
else{
    console.log(`wrong gmail`);
}



//=========END============
//CODE BY MD EFTIKHAR [MAHI]
