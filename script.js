const display = document.getElementById("display");

function AppendToDisplay(input){
    display.value += input;
}

function calculate(){
     try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value("error");
    }
}

function ClearDisplay(){
    display.value = "";
    }

    