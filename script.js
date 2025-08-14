
function copy(className){
    let textToCopy=document.querySelector(`.${className}`).innerText;
    navigator.clipboard.writeText(textToCopy);
 

}

function copyCard(className){
    let textToCopy=document.querySelector(`.${className}`).innerHTML;
    navigator.clipboard.writeText(textToCopy);
    


    }
 
console.log("hello")