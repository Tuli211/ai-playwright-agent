// Date formate
const d = new Date();

const date = String(d.getDate()).padStart(2,"0");
const month = String(d.getMonth()+1).padStart(2,"0");
const year = String(d.getFullYear());

const currentDate = `${date}-${month}-${year}`;
console.log(currentDate);

function isLeapYear(year){
     return ((year%4 === 0 && year%100 !== 0) || year%400 === 0);
}
console.log(isLeapYear(2024));
console.log(isLeapYear(2025));


function getDayName(){
    const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    const d = new Date();
    return days[d.getDay()];  
}
console.log(getDayName());

function daysBetween(date1, date2){
     const d1 = new Date(date1).setHours(0,0,0,0);
     const d2 = new Date(date2).setHours(0,0,0,0);
     return Math.abs((d2-d1)/(1000*60*60*24));

}
console.log(daysBetween("2026-01-01", "2026-02-01"));

function addDate(date, noOfDays){
   const d = new Date(date + "T00:00:00");
   d.setDate(d.getDate()+ noOfDays);
   return d.toISOString().split("T")[0];

}
console.log(addDate("2026-02-25", 5));

function isWeekend(date){
     const d = new Date(date + "T00:00:00");
     const day = d.getDay();
     return (day === 0 || day === 6);
}
console.log(isWeekend("2026-02-01"));

function calculateAge(birthDate) {
  const dob = new Date(birthDate + "T00:00:00");
  const today = new Date();

  let age = today.getFullYear() - dob.getFullYear();

  const hasHadBirthday =
    today.getMonth() > dob.getMonth() ||
    (today.getMonth() === dob.getMonth() && today.getDate() >= dob.getDate());

  if (!hasHadBirthday) {
    age--;
  }

  return age;
}

console.log(calculateAge("2000-10-15"));

function nextFriday13(date){
  const d =new Date(date + "T00:00:00");
  while(true){
     d.setDate(d.getDate()+1);
     if(d.getDate() === 13 && d.getDay() === 5) return d.toDateString().split("T")[0];
  }
}
console.log(nextFriday13("2026-02-25"));

function countWeekdays(date1,date2){
   const d1 = new Date(date1 + "T00:00:00");
   const d2 = new Date(date2 + "T00:00:00");
   
   let count = 0;
   while(d1<= d2){
    const day = d1.getDay();
    if(day !== 0 && day !== 6) {count++};

    d1.setDate(d1.getDate()+1);
   }
   return count;
}
console.log(countWeekdays("2026-02-01", "2026-02-10"));


// Get the time ago 
function timeAgo(timestamp){
   const past = new Date(timestamp + "T00:00:00Z");
   const now = new Date();
 
   const diffMs = now - past;

   const seconds = Math.floor(diffMs/1000);
   const minutes = Math.floor(diffMs/(1000*60));
   const hours = Math.floor(diffMs/(1000*60*60));
   const days = Math.floor(diffMs/(1000*60*60*24));

   if(seconds < 60) return `${seconds} seconds ago`;
   if(minutes < 60) return `${minutes} minutes ago`;
   if(hours < 24) return `${hours} hrs ago`;
  
  return `${days} days ago`;
}
console.log(timeAgo("2026-02-25"));