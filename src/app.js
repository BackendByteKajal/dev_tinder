const express = require("express");

const app = express();

const port = 3000;

app.use('/health',(req, res) => {
  res.send("Hello From Server..");
  console.log(Date());
});


app.use('/hello',()=>{
    res.send('hello')
})

app.listen(port, () => {
  console.log(`Server is running at port ${port}`);
});
