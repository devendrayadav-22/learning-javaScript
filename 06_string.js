//sequence of characters used to represent text;
let strName = "devendra";
const age = 21;

// console.log("my name is " + strName + " and I am " + 21 + " year old"); //normal string concatination
// console.log(`my name is ${strName} and i am ${age} year old`); //using templete literals
// console.log(strName.length);
// console.log(strName[0]);
// console.log(strName.__proto__);
// console.log(strName.toUpperCase());

const gameName = new String("Winners");
// console.log(gameName[0]);
// console.log(gameName.__proto__);
// console.log(gameName.toLocaleLowerCase());
// console.log(gameName.charAt(3));
// console.log(gameName.indexOf('e'));

// const newString = gameName.substring(0, 4); //only use +ive values and last index value is not included
// console.log(newString);

// const anotherString = gameName.slice(-8, 4); //can take negative values to start form end
// console.log(anotherString);

const vari = "     hello dear how are you   "; 
const varii = "hello dear how are you"; 
console.log(vari);
console.log(vari.trim());// remove whitespace form startng and ending, trimstart and trimend is also available
console.log(varii.search('dear'));

// const url = "https://devendra.com/devedra%20yadav";
// console.log(url.replace('%20', '-'));
// console.log(url.includes('devend'));
// console.log(url.includes('raka'));

// console.log(varii.concat(gameName));
// console.log(varii.split(' '));

const heros = ['Thor', 'IronMan', 'Spiederman','greenGoblin'];
console.log(heros.join());
