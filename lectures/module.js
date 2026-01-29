const { log } = require('console');
const fs = require ('fs');
const os = require ('os');

fs.writeFileSync("dummy.txt", "This is dummy file");
console.log(os.platform());
console.log(os.hostname());
console.log(os.cpus());

const {warn} = require('console'); //custom log

console.log(process.cwd());
console.warn(process.pid);

