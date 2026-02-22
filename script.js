const body=document.getElementById("cont");

const x=document.getElementById("input-field1");
const y=document.getElementById("input-field2");
let z=document.getElementById("text");
//labels
const label1=document.getElementById("label1");
const label2=document.getElementById("label2");
const radios=document.querySelectorAll('input[name="mode"]');







//dynamic labeling
radios.forEach(radio => {
    radio.addEventListener("change",function()
{
    const mode=document.querySelector('input[name="mode"]:checked').value;
    if(mode==="percentOf"){
        label1.innerText="Enter percent value";
        label2.innerText="Enter total value";
        x.placeholder="e.g. 34%";
        y.placeholder="e.g. 100";
    }
    else if(mode==="whatPercent"){
        label1.innerText="Enter part value";
        label2.innerText="Enter total value";
        x.placeholder="e.g. 20";
        y.placeholder="e.g. 145";

    }
    else if(mode==="percentChange")
    {
        label1.innerText="Enter original value";
        label2.innerText="Enter new value";
        x.placeholder="e.g. 200";
        y.placeholder="e.g. 145";
    }
    showResult("");

});
});



//result
function showResult(text){
    document.getElementById('result').innerText=text;
}
//calculate
function calculate()
{
    let num1=Number(x.value.trim());
    let num2=Number(y.value.trim());
    let percent=(num1/100)*num2;
    return percent;
}
let btn=document.getElementById("btn");

//event listener
btn.addEventListener("click",(event)=>{
event.preventDefault();

if(x.value.trim()===""||y.value.trim()===""){

    alert("Inputs cannot be empty...");
    return;

}
if(isNaN(Number(x.value))||isNaN(Number(y.value))){
    return alert("Enter valid numbers...."),
    x.value="",y.value="";
}

//mode selection 
const mode=document.querySelector('input[name="mode"]:checked').value;
let result;
if(mode==="percentOf")
{
  result=calculate();
}
else if(mode==="whatPercent"){
    
    let num1=Number(x.value.trim());
    let num2=Number(y.value.trim());
    if(num2===0) {
        return alert("Can't divide by Zero...");}
    result=(num1/num2)*100;


}
else if(mode==="percentChange"){
    let original=Number(x.value.trim());
    let New=Number(y.value.trim());
    if(original===0) {
        return alert("Can't divide by Zero...");}
    let difference=(New-original);
    result=(difference/original)*100;
    if(result>0){
        z.innerText="Increased";
    }
    else if(result<0){
        z.innerText="Decreased";
    }
    else{
        z.innerText="No change";
    }

}



showResult(result);

});

