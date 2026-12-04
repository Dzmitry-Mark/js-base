const isSuited = 100 - 10 > 90 - 5;
console.log(isSuited);

//                Priority
//         |         |         |
//         v         v         v
// 100 - (12) 10 > (10) 90 - (12) 5
//     90 > 85
//      True

const a = 6 + 10 / 2; // 6 + (12) 10 / (13) 2 => 11
console.log(a);

const b = (6 + 10) / 2; // (6 + (12) 10) (19) / (13) 2 => 8
console.log(b);

let c;
let d;
c = d = 100 + 50; // (c = (d = (150)))
console.log(c);
console.log(d);
