//object properties and access specefic properties
const car ={
    name: `Mustang`,
    price: 100,
    color:{
        color1:`Red`,
        Color2: `Black`
    }
};

/*console.log(car);
console.log(car.price);
console.log(car.color.color1);
car.name=`Lamborghini`;
console.log(car);
car[`name`]=`Aston Martin`;
console.log(car[`name`]);
const optional = `name`;
car[optional]=`Ferrari`;
console.log(car[optional]);*/

const value = Object.values(car);
console.log(value);
const key = Object.keys(car);
console.log(key);

for(const result in car){
   // console.log(result);
    console.log(car[result]);
}

for(const result2 of key){
    console.log(car[result2]);
}
//challenge:
//1.take two objects and calculate which team has got most fauls,yellow and red cars.


//=========END============
//CODE BY MD EFTIKHAR [MAHI]

