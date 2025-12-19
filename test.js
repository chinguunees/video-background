const arr = [10, 23, 7, 46];
let sda = [];
const newArr = arr.filter((a) => {
  if (a > 10) {
    sda = a;
    return;
  }
});

console.log(sda);

const errr = [10, 20, 30, 40, 50, 60];
const niilbeer = errr.reduce((a, b) => a + b, 0);
console.log(niilbeer);
