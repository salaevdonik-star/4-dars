const fs = require("fs")

const readFile = (file_name) => {
  return JSON.parse (fs.readFileSync("./data/" + file_name, "utf-8"))
}

const writeFile = (file_name, data) => {
  return fs.writeFileSync("./data/" + file_name, JSON.stringify(data, null, 4))
}


module.exports = {
  readFile,
  writeFile
}