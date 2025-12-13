export function displayDialogue(text, onDisplayEnd) {
    const dialogueUI = document.getElementById("textbox-container");

    const dialogue = document.getElementById("dialogue");

    dialogueUI.style.display = "block";

    let index = 0;
    let curretText = "";
    const intervalRef = setInterval(()=>{
        if(index < text.length){
            curretText += text[index];
            dialogue.innerHTML = curretText;
            index++;
            return;
        }
        clearInterval(intervalRef);
        
    },5);

    const closeBtn = document.getElementById("close");
    function onCloseBtnClick() {
        onDisplayEnd();
        dialogueUI.style.display = "none";
        dialogue.innerHTML="";
        clearInterval(intervalRef);
        closeBtn.removeEventListener("click",onCloseBtnClick);

        const canvas = document.querySelector("canvas");
        if (canvas) canvas.focus();
    }

    closeBtn.addEventListener("click",onCloseBtnClick)
}

export function setCamScale(k) {
    const resizeFacter = k.width()/k.height();
    if (resizeFacter < 1){
        k.camScale(k.vec2(1));
        return;
    }

    k.camScale(k.vec2(1.5));
}