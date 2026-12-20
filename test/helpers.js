const fs = require("fs");
const { ROOT, run, tsc } = require("../scripts/run");

const read = (p) => fs.readFileSync(p, "utf8").replace(/\r\n/g, "\n");

module.exports = { ROOT, run, tsc, read };
