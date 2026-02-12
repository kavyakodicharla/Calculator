let dis = document.getElementById("display");

function append (value) {
    dis.value += value;
}

function clearDisplay() {
    dis.value  =  "";
}

function deleteChar() {
    dis.value = dis.value.slice(0, -1)
}

function calculate() {
    try {
        dis.value = eval(dis.value);
    } catch {
        dis.value = "Error";
    }
}
