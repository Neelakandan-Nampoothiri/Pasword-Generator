

function RandomPassword(length,includeLowerCase,includeUpperCase,includeNumbers,includeSymbols){
    const LowerCase="abcdefghijklmnopqrstuvwxyz";
    const UpperCase="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const Numbers="0123456789";
    const Symbols="!@#$%^&*()_+=-";
     
    let allowedchars="";
    let password="";
    
    
    allowedchars+=LowerCase?LowerCase:"";
    allowedchars+=UpperCase?UpperCase:"";
    allowedchars+=Numbers?Numbers:"";
    allowedchars+=Symbols?Symbols:"";


    if(length <= 0){
        return `password length atleast one`;
    }
    else if(allowedchars.length === 0){
        return `atleast 1 set of character needs to be selected`
    }
    else{

        for(let i=0 ; i < length ; i++){
            let randowIndex=Math.floor(Math.random()*allowedchars.length);
            password += allowedchars[randowIndex];
            
        }
    }
       
        return password;


   
}
const length=10;
const includeLowerCase=true;
const includeUpperCase=true;
const includeNumbers=true;
const includeSymbols=true;

const password=RandomPassword(length,
    includeLowerCase,
    includeUpperCase,
    includeNumbers,
    includeSymbols
);

document.getElementById("password").textContent=`Generated Password: ${password}`;