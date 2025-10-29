const containerE1=document.querySelector(".container");
const carrers=["Web developer","code writer"," student of undergraduation"];
let carrerIndex=0;
let characterIndex=0;
updateText();
function updateText(){
    containerE1.innerHTML=    
    `<h1>i am ${carrers[carrerIndex].slice(0,1)==="i"?"am":"a"}${carrers[carrerIndex].slice(0,characterIndex)}</h1>`;
    characterIndex++;
    if(characterIndex>=carrers
    [carrerIndex].length){
        carrerIndex++;
        characterIndex=100;
}
if(carrerIndex===carrers.length){
    carrerIndex=0;
}
setTimeout(updateText,500);

}