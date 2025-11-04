let name = "Элнур";
let age = 19;
let isStudent = true;

console.log("Имя:", name);
console.log("Возраст:", age);
console.log("Студент:", isStudent);


if (age < 18) {
    console.log("Доступ ограничен");
} else {
    console.log("Добро пожаловать!");
}


let favoriteLanguages = ["JavaScript", "Python", "C++"];
for (let lang of favoriteLanguages) {
    console.log("Любимый язык:", lang);
}


function sum(a, b) {
    return a + b;
}
console.log("Результат суммы:", sum(5, 7));


document.getElementById("contactBtn").addEventListener("click", function () {
    alert("Спасибо за обращение!");
}
);
