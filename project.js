

const buttons = document.querySelectorAll('.c1');
const upbutton =document.querySelector('#up');
const downbutton =document.querySelector('#down');
const rightbutton =document.querySelector('#right');
const validpj = document.querySelector("#pre2");
const leftbutton =document.querySelector('#left');



const speeddial=document.querySelector("#speeddial");
const speeddial1=document.querySelector("#speeddial1");
const speeddial2=document.querySelector("#speeddial2");

var gamemode=1;
var buttonposition;
const arrp = [];
var deathblocks =[];
var direc1=1;
var score=0;


var gamerunning = true;


var activeno=1;
var positionchaserdelayed;
var positionrunnerdelayed;

var positionmanualrunner =-1;


//////////////////////////









//creating array of positions values

for(let j=0;j<900;j++){
    arrp[j]=j;
}



/// to   create do not visit blocks

for( let i=0;i<60;i++){
    buttons[i].innerHTML="#";
    deathblocks.push(i);

}

for( let i=840;i<900;i++){
    buttons[i].innerHTML="#";
    deathblocks.push(i);

}




//////////////////////////
////////////////////////// prize generator
var prizepos =1;
function prize(){

    

    const rand2 = Math.floor(Math.random() * 899);

 prizepos=rand2;
 buttons[rand2].style.backgroundColor="red";

 if(chechvalidposition(prizepos)==true){
    buttons[rand2].style.backgroundColor="#DDDDDD";
    
}
}


//if(chechvalidposition(prizepos)==true){
    //buttons[prizepos].style.backgroundColor="#DDDDDD";
    //prize();
//}
////// function  tocheckif current position is valid


function chechvalidposition( position1){
    
    for(var i=0;i<deathblocks.length;i++){


        if(position1==deathblocks[i]){
            
            return true;
        }
    
}
return false;
}

///// to change direction when key pressed

window.addEventListener("keypress", function(event) {

    const key = event.key 
  
    if (key.toLowerCase() === "w") {
        direc1=3;      
}

    if (key.toLowerCase() === "a") {
        direc1=2;
}

      if (key.toLowerCase() === "s") {
        direc1=4;        
}

      if (key.toLowerCase() === "d") {
        direc1=1;        
}
    

  });

/////// to take ip form onscreen keys

/////// i ended up getting rid of it 


////// imp function to move box
//////////////////////////
//////////////////////
/////////////////////////
var game2running =false;

var gamemode2speed=50;

function disp(posi){



    if(gamemode==2){

    if(buttons[prizepos].style.backgroundColor!="red"){
        score++;
       
        prize();

    }
    }

    if(gamemode==1){
        buttons[positionmanualrunner].style.innerH="#DDDDDD";
        return;
    }

    
    


    setTimeout(() => {



        if(positionchaser==buttonposition){
            alert("you lost1");
            window.location.reload();
        }

            buttonposition=posi;
            if(chechvalidposition(buttonposition)==true){
                alert("lost with score" +" "+score);
                window.location.reload();
            };

            if(validpj.innerHTML!="     parv-(java script)"){
                return;
            }
            
                
            

        if(direc1==1){
        
        buttons[posi-1].style.backgroundColor="#DDDDDD";
        buttons[posi+1].style.backgroundColor="#DDDDDD";
        buttons[posi-30].style.backgroundColor="#DDDDDD";
        buttons[posi+30].style.backgroundColor="#DDDDDD";
        


            buttons[posi].style.backgroundColor="blue";

            if(game2running==true){

                positionmanualrunner=posi+1;
                disp(posi+1)
            }else{
                buttons[positionmanualrunner].style.backgroundColor="#DDDDDD";
            }
        }

            if(direc1==2){
  
                buttons[posi+1].style.backgroundColor="#DDDDDD";
                buttons[posi-1].style.backgroundColor="#DDDDDD";
                buttons[posi+30].style.backgroundColor="#DDDDDD";        
                buttons[posi-30].style.backgroundColor="#DDDDDD";
        

                    buttons[posi].style.backgroundColor="blue";

                    if(game2running==true){
                        positionmanualrunner=posi-1;
                        disp(posi-1)
                    }else{
                        buttons[positionmanualrunner].style.backgroundColor="#DDDDDD";
                    }
                    }

                    if(direc1==3){

                        buttons[posi-30].style.backgroundColor="#DDDDDD";
                        buttons[posi-1].style.backgroundColor="#DDDDDD";
                        buttons[posi+1].style.backgroundColor="#DDDDDD";
                        buttons[posi+30].style.backgroundColor="#DDDDDD";

                            buttons[posi].style.backgroundColor="blue";

                            if(game2running==true){
                                positionmanualrunner=posi-30;
                                disp(posi-30)
                            }else{
                                buttons[positionmanualrunner].style.backgroundColor="#DDDDDD";
                            }
                            }
                            if(direc1==4){
                                  
                                

                                buttons[posi-30].style.backgroundColor="#DDDDDD";
                                buttons[posi-1].style.backgroundColor="#DDDDDD";
                                buttons[posi+30].style.backgroundColor="#DDDDDD";
                                buttons[posi+1].style.backgroundColor="#DDDDDD";

                                    buttons[posi].style.backgroundColor="blue";

                                    if(game2running==true){
                                        positionmanualrunner=posi+30;
                                        disp(posi+30)
                                    }else{
                                        buttons[positionmanualrunner].style.backgroundColor="#DDDDDD";
                                    }
                                    }
       
        
    }, gamemode2speed);  

   
       
    

chasermove(buttonposition,positionchaser);
////  moverunner(positionrunner,positionchaser);
}



////////////////////////
///////////////////////
///////////////////////
/////assigning the disp function to all btns 
activeno=0;

for(let i=0;i<900;i++){


    buttons[i].addEventListener('click', function() {

        if(activeno==1||gamemode!=2){
            return;
        }
            activeno=1;

        disp(arrp[i]);

    });
  
}


////////////////////////////////////////////////////////////////// function for movement of chaser
/////////////////////////////////////////////////////////////////////////////////////////////
var updatefreq=5;
function delayedupdate( oldv,newv){

if(updatefreq<=0){
    updatefreq=15;
    return newv;
}else{
    updatefreq--;
    return oldv;
}

}
/////////////////


var rand3 = Math.floor(Math.random() * 899);
while(chechvalidposition(rand3)!=false){
    rand3 = Math.floor(Math.random() * 899);
}
var positionchaser=rand3;
positionchaserdelayed=rand3;
buttons[positionchaser].style.backgroundColor="grey";
buttons[positionchaser].innerHTML=" . ";



function chasermove(bp,cp){

    var rowbox1= bp/30 ;
    var columnbox1= bp%30;
    var rowchaser1= cp/30;
    var columnchaser1= cp%30;

    var turn=Math.floor(Math.random() * 5);


    
const rowbox= Math.floor(rowbox1);
const columnbox= Math.floor(columnbox1);
const rowchaser= Math.floor(rowchaser1);
const columnchaser= Math.floor(columnchaser1);

if(turn==1||turn==4){

        if((columnbox!=columnchaser)){


            if(columnbox<columnchaser){

                if(cp-1!=positionrunner&&cp-2!=positionrunner){
                buttons[cp].style.backgroundColor="#DDDDDD"
                buttons[cp].innerHTML="";
                cp--;
                buttons[cp].style.backgroundColor="grey"
                buttons[cp].innerHTML=" . ";

                positionchaser=cp;
                positionchaserdelayed=delayedupdate(positionchaserdelayed,cp);

                if(cp==bp){
                    //
                }

            return;}else{ chasermove(bp,cp)}}

        if(columnbox>columnchaser){

            if(cp+1!=positionrunner&&cp+2!=positionrunner){
            buttons[cp].style.backgroundColor="#DDDDDD"
                buttons[cp].innerHTML="";
                cp++;
                buttons[cp].style.backgroundColor="grey"
                buttons[cp].innerHTML=" . ";

                positionchaser=cp;
                positionchaserdelayed=delayedupdate(positionchaserdelayed,cp);
                if(cp==bp){
                    //
                }
        return;}else{ chasermove(bp,cp)}}

   
        }}


if(turn ==2||turn==5){
    if((rowbox!=rowchaser)){

        if(rowbox<rowchaser){

            if(cp-30!=positionrunner&&cp-60!=positionrunner){

            buttons[cp].style.backgroundColor="#DDDDDD"
            buttons[cp].innerHTML="";
            cp=cp-30;
            buttons[cp].style.backgroundColor="grey"
            buttons[cp].innerHTML=" . ";
            positionchaser=cp;
            positionchaserdelayed=delayedupdate(positionchaserdelayed,cp);
            if(cp==bp){
            //
            }
       return;
     }else{chasermove(bp,cp) }}

        if(rowbox>rowchaser){

            if(cp+30!=positionrunner&&cp+60!=positionrunner){

            buttons[cp].style.backgroundColor="#DDDDDD"
            buttons[cp].innerHTML="";
            cp=cp+30;
            buttons[cp].style.backgroundColor="grey"
            buttons[cp].innerHTML=" . ";
            positionchaser=cp;
            positionchaserdelayed=delayedupdate(positionchaserdelayed,cp);
            if(cp==bp){
                //
            }
        return;
    }else{ chasermove(bp,cp)}}
 
    }}

    if(turn==3){

        return;
    }



}
   

/////////////////////////////////////////////////////////////
///////////////////////////////////////////////////////////
////////////////////////////////////////////////////////////  function for movement of runner 

///// initialization


var rand4 = Math.floor(Math.random() * 899);
while(chechvalidposition(rand4)!=false&&rand4!=positionchaser){
    rand4 = Math.floor(Math.random() * 899);
}
var positionrunner=rand4;
positionrunnerdelayed=rand4;
buttons[positionrunner].style.backgroundColor="green";
buttons[positionrunner].innerHTML=" . ";

///////// distance calcuclating function


function calculatesdistance( point1,point2){

var rowpoint1=point1/30;
var columnpoint1=point1%30;

var rowpoint2=point2/30;
var columnpoint2=point2%30;

    
const rowpoint11= Math.floor(rowpoint1);
    const columnpoint11= Math.floor(columnpoint1);
    
const rowpoint22= Math.floor(rowpoint2);
    const columnpoint22= Math.floor(columnpoint2);

var a= (columnpoint22-columnpoint11);
a=a*a;
var b= (rowpoint22-rowpoint11);
b=b*b;
b=a+b;

b=Math.sqrt(b);
return b;

}

/////////////////////////////////////////////////////////
//////////////////////////////////////////////////////// to decide next position of runner

function moverunnerhelper(bp,cp){
  
    var rowbox1= bp/30 ;
    var columnbox1= bp%30;
    var rowchaser1= cp/30;
    var columnchaser1= cp%30;

    var turn=Math.floor(Math.random() * 5);


    
const rowbox= Math.floor(rowbox1);
const columnbox= Math.floor(columnbox1);
const rowchaser= Math.floor(rowchaser1);
const columnchaser= Math.floor(columnchaser1);



if(turn==1||turn==4){

        if((columnbox!=columnchaser)){


            if(columnbox<columnchaser){
                if(cp-1!=positionchaser&&cp-2!=positionchaser ){
                buttons[cp].style.backgroundColor="#DDDDDD"
                buttons[cp].innerHTML="";
                cp--;
                buttons[cp].style.backgroundColor="black"
                buttons[cp].innerHTML=" . ";

                positionrunner=cp;
                

                if(cp==bp){
                    //
                }

            return;}else{ moverunnerhelper(bp,cp)}}

        if(columnbox>columnchaser){
            if(cp+1!=positionchaser&&cp+2!=positionchaser){

            buttons[cp].style.backgroundColor="#DDDDDD"
                buttons[cp].innerHTML="";
                cp++;
                buttons[cp].style.backgroundColor="black"
                buttons[cp].innerHTML=" . ";

                positionrunner=cp;
                if(cp==bp){
                   //
                }
        return;}else{ moverunnerhelper(bp,cp)}}

   
        }}


if(turn ==2||turn==5){
    if((rowbox!=rowchaser)){

        if(rowbox<rowchaser){

            if(cp-30!=positionchaser&&cp-60!=positionchaser){

            buttons[cp].style.backgroundColor="#DDDDDD"
            buttons[cp].innerHTML="";
            cp=cp-30;
            buttons[cp].style.backgroundColor="black"
            buttons[cp].innerHTML=" . ";
            positionrunner=cp;
            if(cp==bp){
                //
            }
       return;
            }else{ moverunnerhelper(bp,cp)}}

        if(rowbox>rowchaser){
            if(cp+30!=positionchaser&&cp+60!=positionchaser){

            buttons[cp].style.backgroundColor="#DDDDDD"
            buttons[cp].innerHTML="";
            cp=cp+30;
            buttons[cp].style.backgroundColor="black"
            buttons[cp].innerHTML=" . ";
            positionrunner=cp;
            if(cp==bp){
               //
            }
        return;
    }else{moverunnerhelper(bp,cp) }}
 
    }}

    if(turn==3){

        return;
    }



}

////////////////////////////// moves   runner by 1 position when called



function moverunner(positionrunner,positionchaser){


    
    var a=calculatesdistance(60,positionchaser);
    var b=calculatesdistance(89,positionchaser);
    var c=calculatesdistance(810,positionchaser);
    var d=calculatesdistance(839,positionchaser);
    //
    var f=calculatesdistance(positionchaser,positionrunner);



var biggest= Math.max(a,b,c,d);


//if( e<f){
    
    
    //moverunnerhelper(prizepos,positionrunner);
    
//}

if(biggest==a){

moverunnerhelper(60,positionrunner);
}

if(biggest==b){

    moverunnerhelper(89,positionrunner);

}

if(biggest==c){
    moverunnerhelper(810,positionrunner);

}

if(biggest==d){

    moverunnerhelper(839,positionrunner);
}

}

//////////////////////////////////////////////////// gamemode 


const gamemode1 =document.querySelector('#gamemode1');
const gamemode2 =document.querySelector('#gamemode2');

gamemode2.addEventListener('click',function(){

    gamemode2speed=50;

   game2running=true;

    if(gamerunning==true){
     
        gamerunning=false;
    }
    alert("click on the grid to start");
    gamemode =2;
    buttons[positionrunner].style.backgroundColor="#DDDDDD";

   
  
    

});

gamemode1.addEventListener('click',function(){

    gamemode =1;
    activeno=0;
    game2running=false;
    timedelaygame=50;

    buttons[positionmanualrunner].style.backgroundColor="#DDDDDD";
    buttons[prizepos].style.backgroundColor="#DDDDDD";
    

    if(gamerunning==false){

        gamerunning=true;
    rungame();}
});

////////////////////////////////////////////////////////// reload 



const restart =document.querySelector("#RESTART");

restart.addEventListener('click',function(){
    window.location.reload();
});





/////////////////////////////////////////////////////
///////////////////////////////////////////////////      running the game with time delays

var timedelaygame=50;
  
function rungame(){

   
   
   

setTimeout(function() {

    if(gamerunning==false){
        return;
    }

    if(validpj.innerHTML!="     parv-(java script)"){
        return;
    }

    chasermove(positionrunner,positionchaser);



moverunner(positionrunner,positionchaserdelayed);
moverunner(positionrunner,positionchaserdelayed);

if(gamerunning==true){
   
   
    rungame();
}


}, timedelaygame);

}

rungame();



//////////////////////////////////////////////
//////////////////////////////////////////////     SPEED CONTROL 





speeddial.addEventListener('click',function(){
   
   
timedelaygame=timedelaygame-10;
gamemode2speed=gamemode2speed-10;
});


speeddial1.addEventListener('click',function(){
    
timedelaygame=timedelaygame+10;
gamemode2speed=gamemode2speed+10;
});


speeddial2.addEventListener('click',function(){
    console.log("fn");
timedelaygame=50;
gamemode2speed=50;
});
///////////////////////////////
/////////////////////////////////      start and stop buttons

const startbutton =document.querySelector("#startbutton");
const stopbutton =document.querySelector("#stopbutton");






startbutton.addEventListener('click',function(){




    if(gamemode==2){

        if(game2running==false){

            game2running=true;
            disp(positionmanualrunner);

        }


return;

    }


    if(gamemode==1){
    if(gamerunning==false){
        rungame();


        gamerunning=true;
    }else{

        console.log("already running");
    }
}

});



stopbutton.addEventListener('click',function(){




 if(gamemode==2){

 


        if(game2running==true){
            game2running=false;
        }

        console.log("g2s");
        return;
    
    }
    if(gamemode==1){

    

    if(gamerunning==true){
        

        gamerunning=false;
    }else{

        console.log("not running already");
    }}



   

});