let gameSeq=[];
let userSeq=[];

let btns=["yellow", "red", "purple", "green"];

let started=false;
let level= 0;

let h2=document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(started==false){
        started=true;
        levelup();
    }
});

function btnFlash(btn){
   btn.classList.add("flash");
   setTimeout(function(){
    btn.classList.remove("flash");
   },300);

}

function levelup(){
    userSeq=[];
    level++;
    h2.innerText= `level ${level}`;

    let randIndex= Math.floor(Math.random()*3);
    let randColor= btns[randIndex];
    let randBtn= document.querySelector(`.${randColor}`);
    gameSeq.push(randColor);
    btnFlash(randBtn);
}

function checkAns(i){
        if(userSeq[i]===gameSeq[i]){
            if(userSeq.length==gameSeq.length){
            setTimeout(levelup,1000);
        }
            
        }else{
            h2.innerHTML=`Game Over! Your score was <B> ${level}</B>.<br>Press any key to start again.`;
            document.querySelector("body").style.backgroundColor="red";
            setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
            },200);
            reset();
        }
}

function btnPress(){
    let btn= this;
    btnFlash(btn);

    usercolor=btn.getAttribute("id");
    userSeq.push(usercolor);

    checkAns(userSeq.length-1);
}


let allBtns= document.querySelectorAll(".btn");
for(btn of allBtns){
    btn.addEventListener("click",btnPress);
}


function reset(){
 started=false;
 gameSeq=[];
 userSeq=[];
 level=0;
}
