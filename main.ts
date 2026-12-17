// One line for Grandma: plain words, a familiar picture, and a small punchline.
const fs = require("node:fs");

const entry = "Grandma, I'm a data analyst: I study giant shopping lists until they confess why your neighbors only buy soup on Tuesdays.";

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", entry);
console.log(entry);
