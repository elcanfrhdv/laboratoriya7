//tap1
function goster() {
    var metn = document.getElementById("yazi").value;
    document.getElementById("netice").innerHTML = metn;
}
//tap2
function hesabla(emel) {
    var a = Number(document.getElementById("a").value);
    var b = Number(document.getElementById("b").value);

    if (emel == "+") {
        document.getElementById("netice").innerHTML = a + b;
    } else {
        document.getElementById("netice").innerHTML = a - b;
    }
}
//tap3
var say = 0;

function artir() {
    say++;
    document.getElementById("say").innerHTML = say;
}

function azalt() {
    say--;
    document.getElementById("say").innerHTML = say;
}
//tap4
var n = 8;
var faktorial = 1;

for (var i = 1; i <= n; i++) {
    faktorial = faktorial * i;
}

console.log(faktorial);