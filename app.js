let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector(".reset-btn");
let newBtn=document.querySelector(".new-btn");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector(".msg");

let turno=true;

const winPatterns=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [2,1,0],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
    
];

const resetGame=()=>{
    turno=true;
    enableBoxes();
    msgcontainer.classList.add("hide");
}
boxes.forEach((box)=>{

    box.addEventListener("click",()=>{
        
       if(turno){

           box.innerText=("0");
           turno=false;
       }
       else{
        box.innerText=("X");
        turno=true;
       }
       box.disabled=true;
       checkWinner();
    });
});
const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}
const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }
}
const showWinner=(winner)=>{
    msg.innerText=(`congratulation winner is ${winner}`);
    msgcontainer.classList.remove("hide");
    disableBoxes();
}
const checkWinner=()=>{
    for(let pattern of winPatterns){
        
           let pos1= boxes[pattern[0]].innerText;
           let pos2= boxes[pattern[1]].innerText;
           let pos3= boxes[pattern[2]].innerText;

           if(pos1!="" && pos2!="" && pos3!=""){
            if(pos1===pos2 && pos2===pos3){
                
                showWinner(pos1);
            }
           }
    }
};
newBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);

