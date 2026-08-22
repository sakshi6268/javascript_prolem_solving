// let a = 20;
// let b = 50;
// let c = 40;
// let d = 20;

// if(a > b && a > c && a > d)
// {
//     console.log("a is greater:", a);
// }
// else if(b > a && b > c && b > d)
// {
//     console.log("b is greater:", b);
// }
// else if(c > a && c > b && c > d)
// {
//     console.log("c is greater:", c);
// }
// else if(d > a && d > b && d > c)
// {
//     console.log("d is greater:", d);
// }
// else
// {
//     console.log("Numbers are equal");
// }
let a = 20;
let b = 50;
let c = 40;
let d = 20;

if(a == d && a > b && a > c)
{
    console.log("a and d both are equal and largest");
}
else if(a > b && a > c && a > d)
{
    console.log("a is greater");
}
else if(b > a && b > c && b > d)
{
    console.log("b is greater");
}
else if(c > a && c > b && c > d)
{
    console.log("c is greater");
}
else if(d > a && d > b && d > c)
{
    console.log("d is greater");
}
else
{
    console.log("Numbers are equal");
}