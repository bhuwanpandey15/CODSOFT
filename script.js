const display = document.getElementById("display");
const button = document.querySelectorAll("button");

for (let i = 0; i < button.length; i++) {
    button[i].addEventListener("click", function () {
        const value = this.textContent;

        if (value == 'AC') {
            display.value = "";
        }
        else if (value == "DEL") {
            display.value = display.value.slice(0, -1);
        }
        else if (value == "=") {
            try {
                display.value = eval(display.value);
            }
            catch {
                display.value = "Error";
            }
        }
        else {
            display.value += value;
        }
    });
}


