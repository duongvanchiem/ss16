let a = parseInt(prompt("Nhập số thứ nhất:"));
let b = parseInt(prompt("Nhập số thứ hai:"));

let min = Math.min(a, b);
let max = Math.max(a, b);

let randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;
document.write("Số ngẫu nhiên trong khoảng là: " + randomNumber);
