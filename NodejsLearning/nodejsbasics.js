const fs = require("fs");

// fs.readFile("./docs/blog1.txt", (err, data) => {
//   console.log(err, data.toString()); //data returns buffer it is set of data
// });

// fs.writeFile("./docs/blog1.txt", "hello varun", (err, data) => {
//   console.log(err, data);
// });
// create directory
// if (!fs.existsSync("./assets")) {
//   fs.mkdir("./assets", (err) => {
//     if (err) {
//       console.log("hi", err);
//     }
//     console.log("file created");
//   });
// } else {
//   fs.rmdir("./assets", (err) => {
//     if (err) {
//       console.log(err);
//     }
//     console.log("deleted");
//   });
// }
// fs.unlink to delete files

//stream
// start using data before its finishing

const readstream = fs.createReadStream("./docs/blog1.txt", {
  encoding: "utf-8",
});
const writestream = fs.createWriteStream("./docs/blog2.txt");
// readstream.on("data", (chunck) => {
//   console.log("---new--chunck");
//   console.log(chunck.toString());
//   writestream.write("new chunck");
//   writestream.write(chunck);
// });

// pipe - for readableandwritable stream
readstream.pipe(writestream);
