import plus from "./plus.js";
import minus from "./minus.js";
import multiply from "./multiply.js";
import h from "./h.js";
import mmm from "./mmm.js";

let num1 = Number(prompt("Birinchi sonni kiriting:"));
let num2 = Number(prompt("Ikkinchi sonni kiriting:"));

let buttons = new Map([
    ["btn", plus],
    ["btn2", minus],
    ["btn3", multiply],
    ["btn4", h],
    ["btn5", mmm]
]);

buttons.forEach((value, key) => {
    document.getElementById(key).addEventListener("click", () => {
        alert("Natija: " + value(num1, num2));
    });
});