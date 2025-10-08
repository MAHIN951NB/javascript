//Function

//EX-01;
function hello(){
    console.log(`Oh Hello`);
    console.log(`Good`);
}
hello();
hello();

//EX-02;
function add(x,y){
    let z = x +y;
    console.log(z);
}
add(2,3);

//EX-03;
function add2(a,b){
    let z = a+b;
    return z;
}
var x,y;
x=10;
y=10;
var z = add2(x,y);
console.log(z);

//EX-04;
function cost_wood(x){
    let woodprice =100;
    let total = woodprice * x;
    return total;

}
function cost_bed(y){
    let bedprice = 500;
    let total = bedprice * y;
    return total;
}
function discount(x,y){
    let discountwood = x-(x * 0.10);
    let discountbed = y - (y * 0.5);
    console.log(`wood price after discount ${discountwood}`,`\n`,`bed price after discount ${discountbed}`);
    console.log(`Total Price with Discount`,discountwood+discountbed);
}

var woodprice = cost_wood(100);
var bedprice = cost_bed(350);


console.log(`wood price is : `,woodprice);
console.log(`bed price is:`,bedprice);
console.log(`Total Price Without Discount:`,woodprice+bedprice);
console.log(`\n`);
discount(woodprice,bedprice);


//EXAMPLE-05;
function add(x,y){
    if(typeof x !== `string`&& typeof y !==`string`){
        return x+y;
    }
    else{
        return `please provide valid number`
    }
}
function subtract(x,y){
    if(typeof x !== `string`&& typeof y !==`string`){
        return x-y;
    }
    else{
        return `please provide valid number`
    }
}
function multiply(x,y){
    if(typeof x !== `string`&& typeof y !==`string`){
        return x*y;
    }
    else{
        return `please provide valid number`
    }
}
function devide(x,y){
    if(typeof x !== `string`&& typeof y !==`string`){
        return x/y;
    }
    else{
        return `please provide valid number`
    }
}

function calculator(x,y,z){
    if(z === `add`){
        let final =add(x,y);
        return final;
    }
    if(z === `subtract`){
        let final = subtract(x,y);
        return final;
    }
    if(z === `multiply`){
        let final = multiply(x,y);
        return final;
    }
    if(z === `devide`){
        let final = devide(x,y);
        final = Math.round(final);
        return final;
    }
    else{
        return `wrong operator`;
    }
}
var result = calculator(5,4,"multiply");
console.log(result);




//=========END============
//CODE BY MD EFTIKHAR [MAHI]