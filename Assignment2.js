// 1. Write a function that logs the current file path and directory.(0.5 Grade)
// • Output Example: {File: “/home/user/project/index.js”, Dir: “/home/user/project”}
//  const path = require('path');
//  mypath = {
//    file_name : __filename,
//    dirname : __dirname 
// }
// console.log(mypath);


//Write a function that takes a file path and returns its file name.(0.5 Grade)
// • Input Example: /user/files/report.pdf
// • Output Example:"report.pdf "
// const path = require('path');
// const myFilepath= "/user/files/report.pdf";
// function file_name(myfilepath){
//  console.log(path.basename(myFilepath));
// }
// file_name(myFilepath)

// 3. Write a function that builds a path from an object (0.5 Grade)
// • Input Example:{ dir:"/folder", name:"app", ext:".js"}
// • Output Example: “/folder/app.js
// const path = require('path');
// function buildPath({dir, name, ext}) {
//     return path.join(dir, `${name}${ext}`);
// }
// console.log(buildPath({dir: "/folder", name: "app", ext: ".js"}));


// 4. Write a function that returns the file extension from a given file path.(0.5 Grade)
// • Input Example: /docs/readme.md"
// • Output Example: “.md”
//  const path = require('path');
// const mypath = "/docs/readme.md"
// function fileext(mypath){
//  console.log(path.extname(mypath));
// }
// fileext(mypath)


// 5. Write a function that parses a given path and returns its name and ext.(0.5 Grade)
// • Input Example: /home/app/main.js
// • Output Example:{Name: “main”, Ext:“.js”}

// const path = require('path');
// const mypath = "/docs/readme.md"
// function get_file_info(mypath){
//   const parsedpath= path.parse(mypath)
//   return { name : parsedpath.name , ext:parsedpath.ext }
// }
// console.log(get_file_info(mypath));


// 6. Write a function that checks whether a given path is absolute.(0.5 Grade)
// • Input Example: /home/user/file.txt
// • Output Example: true
//  const path = require('path');
// const mypath= "/home/user/file.txt"
// function isabsolute(mypath){
//  console.log(path.isAbsolute(mypath));
// }
// isabsolute(mypath)



// 7. Write a function that joins multiple segments (0.5 Grade)
// • Input:"src","components", "App.js"
// • Output Example: src/components/App.js

// const path = require('path');
// console.log(path.join("src","components", "App.js"));


// 8. Write a function that resolves a relative path to an absolute one.(0.5 Grade)
// • Input Example: ./index.js
// • Output Example: /home/user/project/src/index.js
  
//  const path = require('path');
// const mypath = "./index.js"
// function resolvefun(mypath) {
//  console.log(path.resolve(mypath));
// }
// resolvefun(mypath)

// 9. Write a function that joins two paths.(0.5 Grade)
// • Input Example: /folder1, folder2/file.txt
// • Output Example: /folder1/folder2/file.txt
// const path = require('path')
// const path1 ="/folder1"
// const path2 ="folder2/file.txt"
// function join2paths(path1,path2){
// console.log(path.join(path1,path2));
// }
// join2paths(path1,path2)

// 10. Write a function that deletes a file asynchronously.(0.5 Grade)
// • Input Example: /path/to/file.txt
// • Output Example: The file.txt is deleted.

//  const path = require('path');
//  const fs = require('fs')
// const mypath ="test.txt"
// function deletefile(mypath){
//  fs.unlink(mypath,(error)=>{console.log(error.message??error);
//     console.log(`file (${mypath})is deleted`);
//  })
// }
// deletefile(mypath)



// 11. Write a function that creates a folder synchronously.(0.5 Grade)
// • Output Example: “Success”

// const path = require('path');
// const fs = require('fs');
// const foldername= "folder2" ;
// function makefolder(foldername){
//  fs.mkdirSync(foldername)
// }
// makefolder(foldername)

// 12. Create an event emitter that listens for a "start" event and logs a welcome message.(0.5 Grade)
// • Output Example: Welcome event triggered!

// const {EventEmitter} = require("events");
// const events = new EventEmitter();
// events.on("start",()=>{
//     console.log("Welcome event triggered!");
// })
// events.emit("start")

// 13. Emit a custom "login" event with a username parameter.(0.5 Grade)
// • Input Example: "Ahmed"
// • Output Example:“User logged in: Ahmed

// const {EventEmitter} = require("events");
//  const events = new EventEmitter();
//  events.on("login",(username)=>{
// console.log(`user logged in: ${username}`);
//  })
//  events.emit("login",("ahmed"))

// 14. Read a file synchronously and log its contents.(0.5 Grade)
// • Input Example: "./notes.txt"
// • Output Example: the file content => “This is a note.”

//  const path = require('path');
//  const fs = require('fs');
// try{
// console.log(fs.readFileSync("./notes.txt",{encoding:"utf8"} ));
//    }
// catch(error){
//     console.log(error.message ?? error);
// }



// 15. Write asynchronously to a file.(0.5 Grade)
// • Input: path: "./async.txt", content: "Async save"
// const path = require('path');
//  const fs = require('fs/promises');
// const mypath = "notes.txt"
//  async function writetofile(mypath){
//  await fs.writeFile(mypath," we did it ",{flag:"a"},(error)=>{
//     if (error){
//         console.log(error.message??error);
//     }
// })
// }
// writetofile(mypath)



// 16. Check if a directory exists. (0.5 Grade)
// • Input Example: "./notes.txt"
// • Output Example: true
// const fs = require('fs');
// const path = require('path');
// console.log(fs.existsSync("./notes.txt"));

// 17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade)
// • Output Example: {Platform: “win32”, Arch: “x64”}
//  لسا مخدناهوش
// const os = require('os');
// function getSystemInfo() {
//     return {
//         Platform: os.platform(),
//         Arch: os.arch()
//     };
// }
// console.log(getSystemInfo());

// 18. Use a readable stream to read a file in chunks and log each chunk. (0.5 Grade)
// • Input Example: "./big.txt"
// • Output Example: log each chunk

// const fs = require("fs");
// const path = require("path");

// const filePath = "notes.txt"
// const stream = fs.createReadStream(filePath, { encoding: "utf8" });

// stream.on("data", (chunk) => {
//   console.log( chunk);
// });

// stream.on("end", () => {
//   console.log("Finished reading file.");
// });

// stream.on("error", (err) => {
//   console.error("Error reading file:", err.message);
// });




// 19. Use readable and writable streams to copy content from one file to another. (0.5 Grade)
// • Input Example: "./source.txt", "./dest.txt"
// • Output Example: File copied using streams

// const fs = require("fs");
// const path = require("path");

// const sourcePath = "notes.txt"
// const destPath = "async.txt"

// const readableStream = fs.createReadStream(sourcePath);
// const writableStream = fs.createWriteStream(destPath);

// readableStream.pipe(writableStream);

// writableStream.on("finish", () => {
//   console.log("File copied using streams");
// });

// readableStream.on("error", (err) => {
//   console.error("Error reading source file:", err.message);
// });

// writableStream.on("error", (err) => {
//   console.error("Error writing destination file:", err.message);
// });

// paaaaaaaaaaaaaart  2 :
// 1)Create an API that adds a new user to your users stored in a JSON file (1 Grade)
//  (ensure that the email of the new user doesn’t exist before)
// o URL: POST /user

// const path = require('path');
// const fs = require('fs');
// const http = require('http');


// const filePath = path.join(__dirname, "users.json")
// const Port = 3000 ;

// const server = http.createServer((req,res)=>{

// if(req.url==="/user" && req.method==="POST"){
// let body = ""

// req.on("data" , (chunk) =>{
// body+= chunk ;
// })

// req.on("end",()=>{
// const {name , age , email} = JSON.parse(body);

// const rawdata = fs.readFileSync( filePath , "utf8");

// const users = rawdata ? JSON.parse(rawdata) : {} ;

//  for (const key in users) {
//         if (users[key].email === email) {
//           res.writeHead(409);
//           return res.end(JSON.stringify({ message: "Email already exists." }));
//         }
//       }
// const id = Date.now();
// users[id] = {id , name , age , email} ;

// fs.writeFileSync(filePath,JSON.stringify(users),"utf8")
// res.writeHead(201);
// res.end(JSON.stringify({message:"added succesfully"}))
// })
// }else{
//     res.writeHead(404);
//     res.end(JSON.stringify({message:"not found"}))
// }

// })
// server.listen(Port, () => {
//   console.log("Server running on port 3000");
// });
// 2)Create an API that updates an existing user's name, age, or email by their ID. The user ID should be retrieved
// from the URL (1 Grade)
//  Note: Remember to update the corresponding values in the JSON file
// o URL: PATCH /user/id

// const path = require('path')
// const fs = require('fs')
// const http = require('http')

// const port = 3000;
// const myfile = path.join(__dirname,"users.json")

// const server = http.createServer((req,res)=>{
// if(req.url.startsWith("/user/")&& req.method==="PATCH"){
// let body = ""
// const id = req.url.split("/")[2];
// req.on("data",(chunk)=>{
//   body += chunk
// })
// req.on("end", () => {
//   const{name,age,email}= body ? JSON.parse(body) : {}
//   const rawdata = fs.readFileSync(myfile,"utf8")
//   const users = rawdata ? JSON.parse(rawdata) : {}
// for(const key in users){
//   if(String(users[key].id)===id){
//    if (name !== undefined)users[key].name=name
//    if (age !== undefined) users[key].age = age
//    if (email !== undefined)users[key].email=email
//   fs.writeFileSync(myfile,JSON.stringify(users),"utf8")
//    res.writeHead(201)
//    return res.end(JSON.stringify({message:"user updated"}))
//   }
// }
// res.writeHead(404)
// res.end(JSON.stringify({message:"user not found"}))
// })

// }
// else{
//   res.writeHead(404)
//   res.end(JSON.stringify({message:"invalid method"}))
// }

// })

// server.listen(port,()=>{
// console.log(`server is running on port ${port}`);
// })


// 3)Create an API that deletes a User by ID. The user id should be retrieved from the URL (1 Grade)
//  Note: Remember to delete the user from the file
// o URL: DELETE /user/id



// const path = require('path')
// const fs = require('fs')
// const http = require('http')

// const port = 3000;
// const myfile = path.join(__dirname,"users.json")

// const server = http.createServer((req,res)=>{
//   if(req.url.startsWith("/user/")&& req.method==="DELETE"){
// const id = req.url.split("/")[2];

//   const rawdata = fs.readFileSync(myfile,"utf8")
//   const users = rawdata ? JSON.parse(rawdata) : {}

//   for(const key in users){
//   if(String(users[key].id)===id){
//    delete users[key];
//   fs.writeFileSync(myfile,JSON.stringify(users),"utf8")
//    res.writeHead(201)
//    return res.end(JSON.stringify({message:"user deleted"}))
//   }
  
// }
// res.writeHead(404);
// return res.end(JSON.stringify({ message: "User ID not found." }));
// } else{
//   res.writeHead(404)
//   res.end(JSON.stringify({message:"invalid method"}))
// }
// })
//  server.listen(port,()=>{
// console.log(`server is running on port ${port}`);
// })




// 4)Create an API that gets all users from the JSON file. (1 Grade)
// o URL: GET /user

// const path = require('path')
// const fs = require('fs')
// const http = require('http')

// const port = 3000;
// const myfile = path.join(__dirname,"users.json")

// const server = http.createServer((req,res)=>{
//   if(req.url === "/user"&& req.method==="GET"){
  
//    const users = fs.readFileSync(myfile,"utf8")
//   res.writeHead(200)
//    res.end(users)
//   }else{
//     res.writeHead(404)
//    res.end(JSON.stringify({message:"invalid method"}))
//   }
// })

// server.listen(port,()=>{
// console.log(`server is running on port ${port}`);
// })
// 5)Create an API that gets User by ID. (1 Grade)
// o URL: GET /user/:id
// o Output:
