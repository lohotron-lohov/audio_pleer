const fs = require("fs");
const list = [];
fs.readdirSync("E:/music").forEach((file) => {
  list.push(file);
});

console.log(typeof list);
console.log(list);
