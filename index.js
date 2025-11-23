const http=require("http")

http.createServer((req,res)=>{
    res.write("hello world here")
    res.end()

})
.listen(9000)