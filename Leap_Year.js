// Leap year ke rules:

// Agar year 400 se divisible hai → Leap Year ✅
// Ya agar year 4 se divisible hai aur 100 se divisible nahi hai → Leap Year ✅
// Warna → Not Leap Year ❌
let years = [2024, 2023];

for(let i = 0; i < years.length; i++)
{
    let year = years[i];

    if(year % 400 == 0 || (year % 4 == 0 && year % 100 !== 0))
    {
        console.log(year + " Leap year");
    }
    else
    {
        console.log(year + " Not leap year");
    }
}