
function changeColor() {
    const btn = document.getElementById("colorBtn");
    btn.style.backgroundColor = "green";
}


function showGreeting() {
    const hour = new Date().getHours();
    let message;

    if (hour < 12) {
        message = "Good Morning!";
    } else if (hour < 18) {
        message = "Good Afternoon!";
    } else {
        message = "Good Evening!";
    }

    alert(message);
}

function addNumbers() {
    const a = document.getElementById("num1").value;
    const b = document.getElementById("num2").value;

    const sum = Number(a) + Number(b);

    document.getElementById("result").innerText =
        "Result: " + sum;
}
