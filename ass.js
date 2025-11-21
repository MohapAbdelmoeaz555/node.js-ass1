//code
//1

let num="123";
num=Number(num)+7;
console.log(num);

//2

let x=0;
if(!x)
{
    console.log("Invalid");
    
}
else{
    console.log(x);
    
}
  
//3

for(let i=0;i<=10;i++)
{
    if(i%2==0)
    {
        continue;
    }else{
        console.log(i);
    }
}


//4

const arry=[1,2,3,4,5]
const result=arry.filter((ele,index,arr)=>
{
    return ele%2==0
})
console.log(result);

//5

let arr1=[1,2,3];
let arr2=[4,5,6];
let arr=[...arr1,...arr2]
console.log(arr);

//6

let day=1;
switch(day)
{
    case 1:
        console.log("sunday");
        break;

    case 2:
        console.log("monday");
        break;

    case 3:
        console.log("tuesday");
        break;

    case 4:
        console.log("wednesday");
        break;

    case 5:
        console.log("thursday");
        break;

    case 6:
        console.log("friday");
        break;
    case 7:
        console.log("saturday");
        break;
    default :
        console.log("none day");
        break;
        
}


//7

let data=["a","ab","abd"];
const length=data.map((ele,index,arr)=>
{
    return ele.length;
})
console.log(length);


//8
function div(n1)
{
    if(n1%3==0&&n1%5==0)
    {
        console.log("Divisible by both");
    }
    else{
        console.log("non Divisible by both");
        
    }
}
div(15)


//9

const power=(n)=>
{
    return (n*n);
}
console.log(power(5));


//10


function name(data={})
{
    const {name,age}=data;
    console.log(name+" is "+age+" year old")
}
name({name:"mohap",age:20})
 

//11

function sum(...data)
{
    let total=0;
    for(let i=0;i<data.length;i++)
    {
        total+=data[i];
    }
    return total;
}
console.log(sum(1,2,3,4,5,));


//12

function one()
{
    return new Promise((resolve, reject) => {
        setTimeout(()=>
        {
            resolve("Success")
        },3000)
    })
}
one().then((re5)=>
{
    console.log(re5);
    
}).catch((error)=>
{
    console.log(error);
    
    
})



//13

function large(...data)
{
    let x=0;
    for(let i=0;i<data.length;i++)
    {
        if(data[i]>data[i+1])
        {
            x=data[i];
        }
        else{
            continue;
        }
    }
    return x
    
}
console.log(large(1,3,7,2,4));



//14
function take(data={})
{
    const{username,age}=data;
    let arr=Object.keys(data);
    console.log(arr);
}
take({username:"mohap",age:25})


//15
function word(n)
{
    return n.split(" ");
}
console.log(word("The quick brown fox"));

//B
//1
/*for each(بستخدمها مع arry فقط,مبعرفش اعمل break فيها,ومبستخدمش فيها await)
(بستخدمها مع كل حاجه مش ار arry بس,واعرف استخدم فيها await,استخدم فيها break)for of
*/


//2
/*(hoisting)برفع ال declaretionاعلي الاسكوب وال var,let,const بيحصلهم
ex
*/
/*

console.log(x);
var x=5;
console.log(x);

*/


/*
TDZ(,الفترة بين ال declereو,initialzation)وبيحصل لل let ,const
*/
/*
console.log(x);




let x=25
*/

//3
/*==متساويين في القيمة بي 
=== متساويين في القيمة و ال date type
*/


//4
/*
ال try بيمشي علي الكود سطر سطر لو في سطر محققش المطلوب بيخرخ ,يدخل علي ال catch 
مهمة عشان بتستخدم فيها await
*/



//5

/*
conversion اناال  بحول ال data type
*/
//ex
/*
let x=25;
x=String(x)
*/
//coercion
/* 
تحويل تلقائي من javascrpt
*/
//ex
/*
5+"5";
5-"5"
*/


