const http = require("http")
const fs = require("fs")
const { readFile, writeFile} = require("./file-system/file-manager")
const uuid = require("uuid")

const app = http.createServer((req, res) => {
  ////////////////////////// Animal //////////////////////
  // GET
  if(req.method === "GET" && req.url === "/animal"){

    const animal = readFile("animal.json")

    res.writeHead(200, {"content-type": "application/json"})
    res.end(JSON.stringify(animal))
  }
  // POST
  else if(req.method === "POST" && req.url === "/add_animal"){
    req.on("data", (chunk) => {
      const userData = JSON.parse(chunk)
      const { name, type, age } = userData
      
      const animal = readFile("animal.json")
      
      animal.push({
        id: uuid.v4(),
        name,
        type,
        age
      })

      writeFile("animal.json", animal)

      res.writeHead(201, {"content-type": "application/json"})
      res.end(JSON.stringify({
        message: "Added new animal"
      }))
    })
  
  }

  ////////////////////////// Car //////////////////////
  // GET
  if(req.method === "GET" && req.url === "/car"){

    const car = readFile("car.json")

    res.writeHead(200, {"content-type": "application/json"})
    res.end(JSON.stringify(car))
  }
  // POST
  else if(req.method === "POST" && req.url === "/add_car"){
    req.on("data", (chunk) => {
      const userData = JSON.parse(chunk)
      const { id, brand, model, year, price, color } = userData
      
      const car = readFile("car.json")
      
      car.push({
        id: uuid.v4(),
        brand,
        model,
        year,
        price,
        color
      })

      writeFile("car.json", car)

      res.writeHead(201, {"content-type": "application/json"})
      res.end(JSON.stringify({
        message: "Added new car"
      }))
    })
  
  }

  ////////////////////////// Book //////////////////////
  // GET
  if(req.method === "GET" && req.url === "/book"){

    const book = readFile("book.json")

    res.writeHead(200, {"content-type": "application/json"})
    res.end(JSON.stringify(book))
  }
  // POST
  else if(req.method === "POST" && req.url === "/add_book"){
    req.on("data", (chunk) => {
      const userData = JSON.parse(chunk)
      const { title, author, genre, year } = userData
      
      const book = readFile("book.json")
      
      book.push({
        id: uuid.v4(),
        title,
        author,
        genre,
        year
      })

      writeFile("book.json", book)

      res.writeHead(201, {"content-type": "application/json"})
      res.end(JSON.stringify({
        message: "Added new book"
      }))
    })
  
  }

  ////////////////////////// Fruit //////////////////////
  // GET
  if(req.method === "GET" && req.url === "/fruit"){

    const fruit = readFile("fruit.json")

    res.writeHead(200, {"content-type": "application/json"})
    res.end(JSON.stringify(fruit))
  }
  // POST
  else if(req.method === "POST" && req.url === "/add_fruit"){
    req.on("data", (chunk) => {
      const userData = JSON.parse(chunk)
      const { name, price, weight, origin } = userData
      
      const fruit = readFile("fruit.json")
      
      fruit.push({
        id: uuid.v4(),
        name,
        price,
        weight,
        origin
      })

      writeFile("fruit.json", fruit)

      res.writeHead(201, {"content-type": "application/json"})
      res.end(JSON.stringify({
        message: "Added new fruit"
      }))
    })
  
  }

})

app.listen(3000, () => {
  console.log("ishladi");
  
})