// Bai 1
let str = "Quý, Nam, Lan, Hùng, Nam";
let students = str.split(", ");
console.log("Mảng students:", students);
students.reverse();
console.log("Mảng sau khi đảo:", students);
if (students.includes("Lan")) {
    console.log("Tên Lan tồn tại trong mảng");
} else {
    console.log("Tên Lan không tồn tại trong mảng");
}
let indexNam = students.indexOf("Nam");
console.log("Vị trí đầu tiên của Nam:", indexNam);

// Bai 2
// let str1 = [100, 200, 300, 400];
// console.log("Duyệt bằng for...of:");
// for (let value of str1) {
//     console.log(value);
// }
// console.log("Duyệt bằng for...in:");
// for (let index in str1) {
//     console.log(index);
// }
// let sum = 0;
// for (let i = 0; i < str1.length; i++) {
//     if (i % 2 === 0) {
//         sum += str1[i];
//     }
// }
// console.log("Tổng các phần tử ở vị trí chẵn:", sum);


