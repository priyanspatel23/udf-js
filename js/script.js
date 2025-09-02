
let output = document.getElementById("output");


// 1. Write a JAVASCRIPT Program to print a greeting message using with argument no return type function when call a function without argument at that time print message Good Morning.

function greeting(msg) {
    if (msg) {
        output.innerHTML += '<div class="output-box"><div>GREETING</div><div>' + msg + '</div></div>';
    } else {
        output.innerHTML += '<div class="output-box"><div>GREETING</div><div>GOOD MORNING</div></div>';
    }
}
greeting();

// 2. Write a JAVASCRIPT Program to find Circle area (area = pi*r*r) using return type with argument function.

var circle = (r) => 3.14 * r * r;
output.innerHTML += '<div class="output-box"><div>CIRCLE AREA</div><div>' + circle(5) + '</div></div>';

 // 3. Write a JAVASCRIPT Program to find Triangle area ( area = (l*h)/2 ) using return type with argument function.

function triangle(b, h) {
    return (b * h) / 2;
}
output.innerHTML += '<div class="output-box"><div>TRIANGLE AREA</div><div>' + triangle(10, 5) + '</div></div>';

// 4. Write a JAVASCRIPT Program to find Rectangle area = l * h using return type with argument function.

function rectangle(l, w) {
    return l * w;
}
output.innerHTML += '<div class="output-box"><div>RECTANGLE AREA</div><div>' + rectangle(8, 6) + '</div></div>';

// 5. Write a JAVASCRIPT Program to find ans of ((b*b)(4*a*c))/(2*a) using return type with argument function.


function formula1(a, b, c) {
    return (b * (4 * a * c)) / (2 * a);
}
output.innerHTML += '<div class="output-box"><div>FORMULA1</div><div>' + formula1(2, 3, 4) + '</div></div>';

// 6. Write a JAVASCRIPT Program to find ans of (a*a) + (2*a*b) + (b*b) using return type with argument function

function formula2(a, b) {
    return (a*a) + (2*a*b) + (b*b);
}
output.innerHTML += '<div class="output-box"><div>FORMULA2</div><div>' + formula2(3, 4) + '</div></div>';

// 7. Write a JAVASCRIPT Program to convert Fahrenheit to Celsius (c = (f-32)/1.8 ) using return type with argument function

var fahrenheitTocelsius = (f) => (f - 32) / 1.8;
output.innerHTML += '<div class="output-box"><div>F TO C (100F)</div><div>' + fahrenheitTocelsius(100) + '</div></div>';

// 8. Write a JAVASCRIPT Program to convert Celsius to Fahrenheit (f= (c*1.8)+32 ) using return type with argument function

function celsiusTofahrenheit(c) {
    return (c * 1.8) + 32;
}
output.innerHTML += '<div class="output-box"><div>C TO F (37C)</div><div>' + celsiusTofahrenheit(37) + '</div></div>';

// 9. Write a JAVASCRIPT Program to find if a given number is odd or even using with argument no return type.

function oddEven(n) {
    if (n % 2 == 0) {
        output.innerHTML += '<div class="output-box"><div>ODD EVEN</div><div>' + n + ' IS EVEN</div></div>';
    } else {
        output.innerHTML += '<div class="output-box"><div>ODD EVEN</div><div>' + n + ' IS ODD</div></div>';
    }
}
oddEven(7);
oddEven(10);

// 10. Write a JAVASCRIPT Program to swap a value without third variable using with argument no return type
function swap(a, b) {
    var before = "A=" + a + " B=" + b;
    a = a + b;
    b = a - b;
    a = a - b;
    var after = "A=" + a + " B=" + b;
    output.innerHTML += '<div class="output-box"><div>SWAP NUMBERS</div><div>' + before + ' | ' + after + '</div></div>';
}
swap(5, 8);

