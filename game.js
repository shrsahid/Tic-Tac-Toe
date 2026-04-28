let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".re-btn");
let newBtn = document.querySelector(".new-game");
let msg = document.querySelector("#msg");
let msgCtn= document.querySelector(".msg-ctn");
let Body = document.querySelector(".main");

let turnO = true;

const winpattern=[
    [0,1,2],
    [0,4,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const resetGame= () => {
    turnO = true;
    enBox();
    msgCtn.classList.add("hide");
    Body.classList.remove("hide");
}

boxes.forEach((box) => {
    box.addEventListener('click',() => {
        if(turnO){
            box.innerText ='O'
            box.style.color="blue"
            turnO = false;
        }else{
            box.innerText ='X'
            box.style.color="red"
            turnO = true;
        }
        box.disabled = true;
        
        checkWinner();
    });
});

// const bodyDis= () =>{
//     Body.classList.add("hide");
// }

const disBox=() =>{
    Body.classList.add("hide");
    for(let box of boxes){
        box.disabled = true;
    }
}
const enBox=() =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText="";
    }
}

const showWinner = (winner) => {
    msg.innerText = `Congratulation !  Winner is ${winner}`;
    msgCtn.classList.remove("hide");
    disBox();
    // bodyDis();
};


const checkWinner = () => {
    for( let pattern of winpattern){
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if( pos1Val !="" && pos2Val != "" && pos3Val !=" "){
            if( pos1Val === pos2Val && pos2Val ===pos3Val){
                console.log("Winner",pos1Val);
                showWinner(pos1Val);
            }
        }
    }
}

newBtn.addEventListener('click',resetGame);
reset.addEventListener('click',resetGame);