//case senstive
//interpretter
//camal case

// document.getElementById("demo").innerHTML = "Hello from java";
// document.getElementById("demo").style.textAlign="center";
// document.getElementById("demo").style.background="rgb(255,0,0)";
// function getData () {
// console.log(123);
// console.log(134);

// }
// calling
// getData();
function convertValue(){
    var dollar=document.getElementById("dollar").value;
    var result=document.getElementById("result");
    // result.innerHTML=dollar * 60 + "Egyption pound";
    // return false;

if(dollar==""){
    result.innerHTML="Enter Value";
}
else if(isNaN(dollar)){
    result.innerHTML="Enter number not text";
}
else if(dollar<0){
    result.innerHTML="Enter positive Number";

}
else if(dollar==0){
    result.innerHTML="Enter Number Rather than Zero";
}
else{
    result.innerHTML=dollar * 60 + "Egyption pound";

}
    return false;

}