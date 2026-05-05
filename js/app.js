let ball = Number(prompt("Ball kiriting:"));

if (ball >= 90) {
    console.log("A'lo");
} else if (ball >= 80) {
    console.log("Yaxshi");
} else if (ball >= 70) {
    console.log("Qoniqarli");
} else {
    console.log("Qoniqarsiz");
}







let son = Number(prompt("Son kiriting:"));
if (son % 2 === 0) {
    console.log("Juft");
} else {
    console.log("Toq");
}




let yil = Number(prompt("Tug‘ilgan yil"));
let yosh = 2026 - yil;

if (yosh < 18) {
    console.log("Voyaga yetmagan");
} else {
    console.log("Yosh:", yosh);
}




let login = prompt("Login");
let parol = prompt("Parol");

if (login === "admin" && parol === "1234") {
    console.log("Hush kelibsiz");
} else {
    console.log("Xato");
}