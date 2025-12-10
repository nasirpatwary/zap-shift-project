const fs = require("fs");
const key = fs.readFileSync("./zap-shift-firebase-adminsdk.json", "utf8");
const base64 = Buffer.from(key).toString("base64");
console.log(base64);

// console.log(0.1 + 0.2 === 0.3);  // false
// const sum = 0.1 + 0.2;
// console.log(Number(sum.toFixed(1)) === 0.3); // true