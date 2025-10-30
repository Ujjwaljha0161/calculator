function appendValue(num) {
    document.getElementById("result").value += num;
}

function clearScreen() {
    document.getElementById("result").value = "";
}

function del() {
    let data = document.getElementById("result").value;
    document.getElementById("result").value = data.slice(0, -1);
}

function calculate() {
    try {
        document.getElementById("result").value = eval(document.getElementById("result").value);
    } catch (err) {
        alert("Invalid Input");
    }
}