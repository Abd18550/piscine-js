import { readdir } from "fs/promises";
import { readFile, writeFile } from "fs/promises";

import path from "path";
async function run() {
  try {
    let res = ""
    let arg = process.argv[2];
    let arr = await readdir(arg);
    let x = 1;
    let arr2 = [];
    for (let i of arr) {
      let jo = path.join(arg, i);
      let re = await readFile(jo,'utf8');

      let jso = JSON.parse(re);
      if (accept(jso)) {
        let spl = i.split("_");
        let first = spl[0];
        let last = spl[1].split(".")[0];
        arr2.push(`${last} ${first}`);
      }
    }
    for (let o of arr2.sort()) {
      res += (`${x}. ${o}`) + '\n';
      x++;
    }
    await writeFile("vip.txt" , res.trim())
  } catch (error) {
    console.error(error);
  }
}

function accept(name) {
    if (name.answer == "yes") return true;
    return false;
}

run();