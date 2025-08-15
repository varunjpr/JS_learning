const fs = require("fs");
const http = require("http");
const _ = require("lodash");
const server = http.createServer((Req, res) => {
  console.log("e");
  const num = _.random(0, 20);
  console.log(num);
  //   res.setHeader("Content-Type", "text/plain");
  res.setHeader("Content-Type", "text/html");

  //   res.write("<p>hello,ninja</p>");
  //   res.end();

  //sendingfiledata
  fs.readFile("./assets/index.html", (err, data) => {
    // res.write(data);
    // res.end();
    // or we can write
    res.end(data);
  });
  //   for redirecting locations
  //   res.setHeader("location", "/about");
  //   res.end();
});
server.listen(3000, "localhost", () => {
  console.log("listeningport");
});
