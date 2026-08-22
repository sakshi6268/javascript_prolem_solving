// let arr = [10, 20, 30];
// let result = arr.reduce((total, num) => total + num, 0);

// console.log(result);


// let arr = [10, 20, 30, 40];

// let ans = arr.reduce((total, num) => total + num);

// console.log(ans);

// let arr = [5, 10, 15, 20];
// let temp = arr.reduce((total,num) => total +num, 0);
// console.log(temp);


// let arr = [2, 4, 6, 8];
// let temp= arr.reduce((total,num)=> total+ num ,0);
// console.log(temp)

// let arr = [10, 5, 20, 15];
// let res = arr.reduce((total,num)=> total+num,0)
// console.log(res);

// let arr = [2, 3, 4];
// let result = arr.reduce((total,num)=> total-num ,0);
// console.log(result);
// maxium number find kro 

let arr = [15, 8, 25, 12, 40];
let min = arr.reduce((total,num)=> {
    if(total<num)
    {
        return total;
    }else
    {
        return num;
    }
},arr[0])
console.log(min);