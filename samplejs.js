document.addEventListener("DOMContentLoaded",function(){

    //Declaration of variable by selecting section itself
const heroBtn=document.querySelector(".hero button");

const heroSection=document.querySelector(".hero");

    //Added 'click event' to the button
    heroBtn.addEventListener("click",()=>{
    
    //showed a pop-up message box
    alert("Welcome to the Indian Defence Forces Website!");
    
    //Changed text content of <h1> tag
    heroSection.querySelector("h1").textContent="Join Indian Defence Today!";
//heroSection.querySelector("p").textContent="Join Indian Defence Today with high josh!";

    //changed text content of button
    heroBtn.textContent="Explore again";
}
);

//======================
// [2] Card Titles Color Change
//======================

//Slect all <h3> elements with class "card"
const cards=document.querySelectorAll(".card h3");

//Create an array of 3 colors
const colors=["#e74c3c","#3498db","#f1c40f"];

//go through each card one by one
cards.forEach((ele, index)=>{

    //change the next color of each <h3> to one of the colors
    ele.style.color=colors[index];
});


//============================================================================
// [2]  Notice Board Blink
//============================================================================

const notice=document.querySelector("aside p");

let visible=true;

setInterval(()=>{

    notice.style.visibility=visible?"hidden":"visible";

    visible=!visible;
},1000)





//============================================================================
// [3]  Form Submission Validation
//============================================================================

const form =document.querySelector("form");

const genderInputs = document.querySelectorAll('input[name="gender"]');

const divisonSelect = document.querySelector('select');

form.addEventListener("submit",function(e){

    e.preventDefault();

    const name = form.querySelector('input[type=text]').value;

    const email = form.querySelector('input[type=email]').value;

    if(name==="" || email===""){

        alert("Please fill all required fields!")
        return;

    }

    let gender="";
    genderInputs.forEach(input=>{
        if(input.checked){
            gender=input.nextSibling.textContent.trim();
        }
    })

    if (gender==='Male' && divisonSelect.value==='Army'){
        alert(`Army suits on your profile, ${name}!`);
    }

    else if (gender==='Female' && divisonSelect.value==='Navy'){
         alert(`Navy suits on your profile, ${name}!`);
    }

    else{
        alert(`Thank you ${name}! Your application has been successfully submitted.`)
    }

    form.reset();





})
























})
