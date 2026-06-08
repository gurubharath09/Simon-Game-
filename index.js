let curr=[]
let original=[]
let round=1
for(let i=0;i<20;i++)
    {
        original.push(Math.floor((Math.random()*4))+1);
        console.log(original[i]);
        
    }
function start()
{
    
    
    for(let i=0;i<round;i++)
    {
        setTimeout(()=>blink(original[i]),1000*(i+1))

    }
   



}
function blink(n)
{
    switch(n)
        {
            case 1:document.getElementById("1").style.backgroundColor="white";
                    setTimeout(()=>
                    {
                        document.getElementById("1").style.backgroundColor="red";
                    },1000);
                    break;
            case 2:document.getElementById("2").style.backgroundColor="white";
                    setTimeout(()=>
                    {
                        document.getElementById("2").style.backgroundColor="blue";
                    },1000);
                    break;
            case 3:document.getElementById("3").style.backgroundColor="white";
                    setTimeout(()=>
                    {
                        document.getElementById("3").style.backgroundColor="yellow";
                    },1000);
                    break;
            case 4:document.getElementById("4").style.backgroundColor="white";
                    setTimeout(()=>
                    {
                        document.getElementById("4").style.backgroundColor="green";
                    },1000);
                    break;
            
        }
}
    
function evalv(numb)
{
    curr.push(numb)
    if(curr[curr.length-1]==original[curr.length-1])
    {
        console.log("Correct");
        if(round==curr.length)
        {
            alert("Round Cleared");
             round+=1;
            curr=[];

        }

    }
    else
    {
        alert("Wrong");
        round=1;
        curr=[];
    }
    
}

