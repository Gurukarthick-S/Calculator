const display = document.getElementById("display");

function add_to_the_display(input){
    if(display.value!=="Error"){
        display.value+=input;
    }
}

function cleardisplay(){
    display.value=""
}

function change(){
    display.value=display.value*-1
}

function remove(){
    if(display.value!=="Error"){
        display.value=display.value.slice(0,-1);
    }
}

function calculate(){
    try{
        display.value= eval(display.value.replace(/x/g,"*").replace(/÷/g,"/"));
    }
    catch(error){
        display.value="Error";
    }
}
