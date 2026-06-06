let display = document.getElementById("display");

function addValue(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}
function percentage(){
    const result= eval(display.value)/ 100;
     display.value = result
}
function backspace(){
    display.value = display.value.slice(0,-1);
}