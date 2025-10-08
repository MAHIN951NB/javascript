//Switch Case
//EXAMPLE :01
var sunday = `sleeping day`;

switch (sunday){
    case `game`:
       console.log(`Today is Game day`);
    break;
    
    case `eat`:
       console.log(`Today is Game day`);
    break;    
    
    case `sleeping day`:
       console.log(`sunday is sleepin day`);
    break;   
    
    default:
        console.log(`didnt match anything`);

}

//EXAMPLE 02;

var obtained = 99.9;
var letter;

switch(true){
    case obtained>89 && obtained<100:
        letter =`A+`;
        console.log(`Grade is`,letter);
        break;
    case obtained>84 && obtained<90:
        letter =`A`;
        console.log(`Grade is`,letter);
        break;
    case obtained>79 && obtained<85:
        letter =`B+`;
        console.log(`Grade is`,letter);
        break;
    case obtained>74 && obtained<80:
        letter =`B`;
        console.log(`Grade is`,letter);   
        break; 
    case obtained>69 && obtained<75:
        letter =`C+`;
        console.log(`Grade is`,letter);   
        break; 
    case obtained>64 && obtained<70:
        letter =`C`;
        console.log(`Grade is`,letter);   
        break; 
    case obtained>59 && obtained<65:
        letter =`D+`;
        console.log(`Grade is`,letter);   
        break; 
    case obtained>49 && obtained<60:
        letter =`D`;
        console.log(`Grade is`,letter);   
        break; 
    case obtained<50:
        letter =`F`;
        console.log(`Grade is`,letter);   
        break; 
    default:
        console.log(`Number  invalid`);

}

//=========END============
//CODE BY MD EFTIKHAR [MAHI]
