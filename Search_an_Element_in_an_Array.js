let arr = [10, 20, 30, 40, 50];

let number = 30;
let number1 = 60;

let found = false;

// number check
for(let i = 0; i < arr.length; i++)
{
    if(arr[i] == number)
    {
        found = true;
        break;
    }
}

if(found)
{
    console.log("Found");
}
else
{
    console.log("Not Found");
}


// number1 check
found = false;

for(let i = 0; i < arr.length; i++)
{
    if(arr[i] == number1)
    {
        found = true;
        break;
    }
}

if(found)
{
    console.log("Found");
}
else
{
    console.log("Not Found");
}