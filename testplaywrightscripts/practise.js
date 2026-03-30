// const str = 'Holiday Month';
// const subStr = str.slice(0,7);
// console.log(subStr);
// console.log(str.indexOf('nth'));
// if(str.includes(subStr)){
//     const newSubStr= subStr.split('d');
//     console.log(newSubStr);

const { console } = require("inspector");

  
// }

// const character = 'o';
// const characterCount = [...str].reduce((acc,currentValue)=>{
//     return currentValue === character ? acc +1 :acc ;
// }, 0);
// console.log(characterCount);

// const sum = [...str].reduce((s,char)=> {
//   s = s + char.charCodeAt(0);
//   return s;
// },0);
// console.log(sum);

// [...str].forEach((char)=> {
//    console.log(char.charCodeAt(0));
// })

// const newArr = [...str].map(char => char = char.charCodeAt(0));
// console.log(newArr);

let num = [1, 2, 3, 4];

let doubledNum = num.map(n=> n*2);
console.log(doubledNum);

let num1 =[1, 2, 3, 4, 5, 6];
let evenNum = num1.filter(n=> n%2 === 0);
console.log(evenNum);

let str =["a", "b", "c"];
let upperCaseStr = str.map(n=> n.toUpperCase());
console.log(upperCaseStr);

let obj =[
  {id:1, name:"John"},
  {id:2, name:"Alice"}
];

let nameObj = obj.map(n=> n.name);
console.log(nameObj);

const evenNumCount = num1.filter(n => n%2 === 0).length;
console.log(evenNumCount);

let obj1= [
  {item:"Pen", price:10},
  {item:"Book", price:50}
];

const totalPriceOfItems = obj1.map(p=> p.price).reduce((total, price)=> total + price, 0);

console.log(totalPriceOfItems);

let obj2 = [
  {name:"A", age:15},
  {name:"B", age:25}
];
let newArr = obj2.filter(user => user.age>18);
console.log(newArr);

let alphabet = ["a","b","a","c","b","a"];
const frequencyCount = alphabet.reduce((acc, ch)=>
                          {acc[ch]= (acc[ch]||0 )+1; 
                            return acc;
                          },{});
console.log(frequencyCount);

let nameArr =[{name:"A"},{name:"B"}];
const newNameArr = nameArr.map(ch=> ch.name);
console.log(newNameArr);

let userArr =[
 {name:"A", active:true},
 {name:"B", active:false}
];


const activeUser = userArr.filter(user=> user.active === false);
console.log(activeUser);

let str1 = "javascript" ;
const vowelcount = [...str1].filter(vowel=> vowel ==='a'|| vowel === 'e'|| vowel === 'i' || vowel === 'o' || vowel==='u').length;
console.log(vowelcount);

let number =[10, 45, 3, 99];
const maxNumber = number.reduce((a,b)=> a>b ? a : b );
console.log(maxNumber);

for(let n=0; n<number.length -1; n++){
    for(let m = 1; m<number.length; m++){
       if(number[n]>number[m]){
         let p = number[m];
         number[m]=number[n];
         number[n] = p;
       }
    }

}


let numArr = [1,2,2,3,4,4];
const newArray = numArr.filter((val,index)=> numArr.indexOf(val) === index );
console.log(newArray);

// Is Palindrom
let newStr = "madam";
const palindrom = [...newStr].reduce((rev,ch)=> ch + rev, "");
const isPalindrom = newStr === palindrom;
  console.log(isPalindrom);

let isStrPalindrom = newStr === newStr.split("").reverse().join("");
console.log(isStrPalindrom);


// Longest Word in String
let longStr ="I love javascript programming";
let newArrayStr = longStr.split(/\s+/);
console.log(newArrayStr);
let longestWord = newArrayStr.filter((acc,word)=>{ acc[word] = word.length;},{});
console.log(longestWord);


// Sum of Even 
let number1 =[1, 2, 3, 4, 5, 6];
let sumOfEvenArr = number1.filter(n=> n%2 === 0).reduce((sum, n)=> sum + n,0);
console.log(sumOfEvenArr);


// Is Two String an Anagram
let string1 = "silent";
let string2 = "listen";
let isAnagrams = false
let sortedString1  =  [...string1].sort().join("");
console.log(sortedString1);
let sortedString2 =  [...string2].sort().join("");
console.log(sortedString2);
if(sortedString1 === sortedString2) { isAnagrams = true; }   

console.log(isAnagrams);


// Missing Number in Array i.e., 4
let number2 = [1, 2, 3, 5];
 for(let i=1; i<=number2.length; i++){
     if(!number2.includes(i)) 
     {console.log(i);}
 }

 

// Duplicate Number in Array
 let number3=[1,2,3,2,4];
 let freqCount = {};
 let duplicateNum = 0;
 for(let i=0; i<number3.length; i++){
       freqCount[number3[i]] = (freqCount[number3[i]] || 0) + 1;
       if(freqCount[number3[i]]>1){
             duplicateNum = number3[i];
       }
      
   }
 console.log(freqCount);
  console.log(duplicateNum);

  //Intersect the array i.e., [3,4]
let number4= [1,2,3,4]; 
let number5 = [3,4,5,6];
let intersectionNum =[];
for(let i=0; i<number4.length; i++){
    for(let j=0; j<number5.length; j++){
     if(number4[i]===number5[j]){
        intersectionNum.push(number4[i]);
     } 
 }
}
console.log(intersectionNum);


// Count the frequency of Zero and move all zero to last in the Array i.e.,[1,3,12,0,0]
let number6 = [0,1,0,3,12];
let newArrayNumber6 = [];
let zeroFrequeCount = number6.filter(num=> num === 0).length;
console.log(zeroFrequeCount);
for(let i=0; i<number6.length; i++){
  if(number6[i] !=0){ newArrayNumber6.push(number6[i]);} }
for(let j=0; j < zeroFrequeCount; j++){ 
     newArrayNumber6.push(0);
}
     
console.log(newArrayNumber6);


// Covert the First Character of each words in String Uppercase and return the new String
let str2 ="hello world from javascript";
let splitStr2 = str2.split(" ");
let newWordArray=[];
console.log(splitStr2);
for(let newStr2 of splitStr2){
     let words = newStr2.split("");
         newWordArray.push(words[0].toUpperCase());
     for(let i=1; i<words.length; i++){
         newWordArray.push(words[i]);
     }
}
console.log(newWordArray.join(""));
let newStringArray = newWordArray.join("");
console.log(newStringArray);


// Frequency of character and check the max frequency holding character
let str3= "aaabbc";
let frequencyChar =[];
let frequencyString = str3.split("").reduce((acc,ch)=> {acc[ch]= (acc[ch] ||0) + 1; return acc;} ,{});
let frequencyStr =str3.split("").reduce((acc,ch)=> {if(acc[ch]) { acc[ch] = acc[ch]+1 } else {acc[ch]=1} return acc;} ,{});
console.log(frequencyString);
console.log(frequencyStr);

let maxChar = null, maxcount = 0;
for(let ch of str3){
  if(frequencyString[ch]> maxcount){
     maxcount =frequencyString[ch];
     maxChar = ch;
  }
}
console.log(maxChar);

//Frequency of words
let words = ["apple", "banana", "apple", "orange", "banana", "apple"];
let frequencyWords = words.reduce((acc,w) => {if(acc[w]) { acc[w] = acc[w]+1 } else {acc[w]=1} return acc;} ,{});
console.log(frequencyWords);

//Flatten Array using reduce & recursive
let array = [1, [2, 3], [4, [5]]];
function flattenArr(array) {
  return  array.reduce((acc, item)=> 
          { 
            if(Array.isArray(item))
              return acc.concat(flattenArr(item));
          else 
            {  acc.push(item); 
              return acc;
            }}, []);
  }
let flattenArrResult = flattenArr(array);
console.log(flattenArrResult);


let people = [
  {name:"Alice", dept:"IT"},
  {name:"Bob", dept:"HR"},
  {name:"John", dept:"IT"}
];

let grouped = people.reduce((acc, person)=>
    { let dept = person.dept; // IT or HR

      if(!acc[dept]){ acc[dept] =  []; }  // create array for that dept 
       acc[dept].push(person);  // acc = {IT: [{name: "Alice", dept:"IT"},{name:"John", dept:"IT"}] , HR: [{}] }
       
       return acc;
    }, {});
console.log(grouped);

let groupedByChar = people.reduce((acc, person)=>
    { let personNameCh = person.name.charAt(0); // A or B

      if(!acc[personNameCh]){ acc[personNameCh] =  []; }  // create array for person name have character A  
       acc[personNameCh].push(person);  // acc = {A: [{name: "Alice", dept:"IT"}],J:[{name:"John", dept:"IT"}] , B: [{}] }
       
       return acc;
    }, {});
console.log(groupedByChar);

let word = ["apple", "bat", "cat", "banana", "dog"];
let groupWords = word.reduce((acc, item)=>
      {  let chLength = item.length;
           if(!acc[chLength]){
              acc[chLength] = [];
           }
           acc[chLength].push(item);
           return acc;
      },{});

console.log(groupWords);

let nums = [1,2,3,4,5,6,7];
let groupByEvenOdd = nums.reduce((acc, n)=>
    { if(!acc[n])
       if(n%2 === 0) {acc.even.push(n);}
       else acc.odd.push(n);
       return acc;

    },{even:[], odd:[]});
console.log(groupByEvenOdd);

let nums1 = [3, -1, 4, -2, 0];
let groupedByPositiveNegative = nums1.reduce((acc, numb)=>
      {
        if(numb>0) acc.positive.push(numb);
          else if(numb<0) acc.negative.push(numb);
           else acc.zero.push(numb);
        return acc;

      },{positive:[], negative:[], zero:[]});

console.log(groupedByPositiveNegative);

let nums2 =[2, 5, 8, 12, 3, 20, 7, 1];
let groupedByRange = nums2.reduce((acc, numb)=>
      {  
         if(numb<5) acc.small.push(numb);
         else if(numb>=5 && numb<=10) acc.medium.push(numb);
           else if(numb>10)  acc.large.push(numb);
        
        return acc; 
      },{small:[], medium:[], large:[]});

console.log(groupedByRange);

let jsWords= ["hi", "hello", "javascript", "cat", "coding", "yes"]
let groupedWordsLen = jsWords.reduce((acc, word)=>
      {
         let wordLength = word.length;
         if(wordLength<=3) acc.short.push(word);
         else if(wordLength<=6) acc.medium.push(word);
          else acc.long.push(word);
        
        return acc;
      },{short:[], medium:[], long:[]}); 
console.log(groupedWordsLen);


//Filters
//Filter words by length > 3
let str4 =["hi", "hello", "cat", "world"];
let newStr4 = str4.filter(w=> w.length>3);
console.log(newStr4);

//Even number Array
let num2 = [1,2,3,4,5,6];
let  newNumArr = num2.filter(n=> n%2===0);
console.log(newNumArr);

//Age above 18
let obj3 = [{name:"A", age:17}, {name:"B", age:21}];
let newObjArr = obj3.filter(y=> y.age>18);
console.log(newObjArr);

let num4=[1,2,2,3,4,4,5];
let removeDuplicate =  num4.filter((value,index, array) => array.indexOf(value) === index );
console.log(removeDuplicate);

let mixed = ["1", 2, "3", 4, null, undefined, 6];
let numberSet = mixed.filter(item => Number.isFinite(item));
console.log(numberSet);

const users = [
  { name: "Alice", active: true, role: "admin" },
  { name: "Bob", active: false, role: "user" },
  { name: "Charlie", active: true, role: "user" }
];
let activeUsers = users.filter(item=> item.active && item.role === "user");
console.log(activeUsers);

//Probelm 1 : find total price of delivered items
const orders = [
  { item: "Laptop", price: 1000, delivered: true },
  { item: "Phone", price: 500, delivered: false },
  { item: "Tablet", price: 700, delivered: true }
];
let priceDeliveredItems = orders.filter(order => order.delivered).reduce((total,order)=> total + order.price,0);
console.log(priceDeliveredItems);

//Probelm 2 : Count how many students passed (marks >= 40)
const students = [
  { name: "A", marks: 80 },
  { name: "B", marks: 30 },
  { name: "C", marks: 90 }
];
let countPassedStudent = orders.filter(student => student.marks>= 40 ).reduce(count=> count+1 , 0);
console.log(countPassedStudent);

//Problem 3: Sum of squares of even numbers
const data = [1,2,3,4,5,6,7,8,9];
let sumofSquareEven = data.filter(n=> n%2 === 0).reduce((sum, n)=> sum + (n*n), 0);
console.log(sumofSquareEven);

//problem 4
const user = [
  { name: "Alice", skills: ["JS", "React"] },
  { name: "Bob", skills: ["HTML"] },
  { name: "Charlie", skills: ["JS", "Node"] }
];
let jsSkilledUser = user.filter(u=> u.skills.includes('JS')).reduce(count=> count+1, 0);
console.log(jsSkilledUser);