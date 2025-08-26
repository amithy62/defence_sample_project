//===========================================================================================================================
// =================[1.] Declare and initialize a variable
//===========================================================================================================================
//let a=2;//use when you want to assign value again
//const b=2;//use when you want to be a variable constant


// let a; //Declare
// a=20; //Initialize
//a=25;
// console.log(a); //Output:25

// const a=5;
// a=10;
// console.log(a);//output:5


//======================================================================================
//===={2}==== For Loop
//======================================================================================

// for(let i=1;i<=5;i++){
//     console.log("For loop Number:",i);
// }
//Output
// node jsBasic.js
// For loop Number: 1
// For loop Number: 2
// For loop Number: 3
// For loop Number: 4
// For loop Number: 5

//===================================================================================================================
//===={3}====  While Loop
//===================================================================================================================
// let i=1;
// while(i<=5){
//     console.log("While Loop Hello: ",i);
//     i++;
// }

// Output:
// PS D:\web development> node jsBasic.js
// While Loop Hello:  1
// While Loop Hello:  2
// While Loop Hello:  3
// While Loop Hello:  4
// While Loop Hello:  5


//===================================================================================================================
//===={4}=== Do While Loop
//===================================================================================================================

// let j=6;
// do{
//     console.log("Do While Count:",j)
//     j++;
// }while(j<=5);

//Output
// PS D:\web development> node jsBasic.js
// Do While Count: 6


// ======================================================================================================================
// ====={5} =======If CSSLayerStatementRule==
// ======================================================================================================================
// let age=18;
// if(age>=18){
//     console.log("You are adult")
// }

// output
// PS D:\web development> node jsBasic.js
// You are adult


//=====================================================================================================================
//======{6}====If-else
//=====================================================================================================================

// let age2=16;
// if(age2>18){
//     console.log("Yor are adult")
// }
// else{
//     console.log("You are not adult")
// }

// Output:
// PS D:\web development> node jsBasic.js
// You are not adult


//=====================================================================================================================
//======{7}====If, else if======
//=====================================================================================================================

// let marks=75;
// if (marks>=90){
//     console.log("Grade A")
// }
// else if(marks>=60){
//     console.log("Grade B")
// }
// else{
//     console.log("Grade C")
// }

// Output:
// PS D:\web development> node jsBasic.js
// Grade B


//============================================================================================================================
//=========={8}====for-of loop
//============================================================================================================================

// let colors=["Red","Green","Blue"];
// for(let a of colors){
//     console.log("Its Color is:",a)
// }

// // Output:
// PS D:\web development> node jsBasic.js
// Its Color is: Red
// Its Color is: Green
// Its Color is: Blue


//=========================================================================================================================
//=======
//=========================================================================================================================

// let colors=["Red","Green","Blue"];
//     for(i=0;i<=2;i++)
//     {
//         if(i==1){
    
//     console.log("Its Color is:",colors[i]);
// }}


// let colors=["Red","Green","Blue"];
// for(let a of colors){
//     if(a==colors[1])
//     {
    
//     console.log("Its Color is:",a);
// }}


// =========================================================================================================================
// ======={9}== for-In loop==
// =========================================================================================================================

// let student={
//     name: "Raj",
//     age: 21,
//     grade: "A"
// };
// for(let key in student){
//     console.log(key+":",student[key])
// }

// Output:
// PS D:\web development> node jsBasic.js
// name: Raj
// age: 21
// grade: A


//============================================================================================================================
//Basic Progrmming

//[1] Sorting Algorithm

// let arr=[5,3,8,4,2]

// for(let i=0;i<arr.length-1;i++){

//     for(let j=i+1;j<arr.length;j++){

//         if(arr[i]>arr[j]){
//             let temp=arr[i];
//             arr[i]=arr[j];
//             arr[j]=temp;
//         }
//     }
// }
// console.log(arr)












let arr=[6,4,5,3,8,2]
for(i=0;i<arr.length-1;i++)
{
    
    for(j=i+1;j<arr.length;j++){

        if(arr[i]>arr[j])
        {
            temp=arr[i];
            arr[i]=arr[j];
            arr[j]=temp;
        }
    }
}
console.log(arr)