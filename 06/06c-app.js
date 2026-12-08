import { framework } from "./06a-framework.js";
import { writeFile, readFile, unlink, rmdir } from "fs"

const app = framework();
const port = 3000;

app.get("sum", function (request, response) {
    let items = request.url.split("/")
    console.log(items)
    response.writeHead(200);
    response.write((Number(items[2]) + Number(items[3])).toString())
    response.end()
})

app.get('createFile', function (request, response) {
    let items = request.url.split("/")


    writeFile(items[2], items[3], function (error) {
        if (error) {
            response.writeHead(500)
            response.write("create file error")
            console.log(error)
            response.end()
        }
        else {
            response.writeHead(200)
            response.write("createFiel done")
            response.end()
        }
    })
})

app.get("readFile", function (request, response) {
    let items = request.url.split("/")

    readFile(items[2], function (error, body) {
        if (error) {
            response.writeHead(500)
            response.write("readFile error")
            response.end()
        } else {
            response.writeHead(200)
            response.write(body)
            response.end()
        }
    })
})
app.get("deleteFile", function (request, response) {
    let items = request.url.split("/")
    unlink(items[2], function (error) {
        if (error) {
            response.writeHead(500)
            response.write("delete file error")
            response.end()
        }
        else {
            response.writeHead(200)
            response.write("delete file done")
            response.end()
        }
    })

})

app.get("delete", function (request, response) {
    let items = request.url.split("/")
    unlink(items[2], function (error) {
        if (error) {
            if (error.code === "EPERM") {
                rmdir(items[2], function (error) {
                    if (error) {
                        response.writeHead(500)
                        response.write("delete folder error")
                        response.end()
                    }
                    else {
                        response.writeHead(200)
                        response.write("delete folder done")
                        response.end()
                    }
                })
            }
            else {
                response.writeHead(200)
                response.write("delete error")
                response.end()
            }
        }
        else {
            response.writeHead(200)
            response.write("delete file done")
            response.end()
        }
    })
})

app.get("signup", function (request, response) {
    readFile("db.json", function (error, fileData) {
        if (error) {
            response.writeHead(500)
            response.write("sign up error")
            response.end()
        } else {
            function getRandomInt(max) {
                return Math.floor(Math.random() * max);
            }

            fileData = fileData.toString()
            fileData = JSON.parse(fileData)
            request.data.id = 10000000 + getRandomInt(1000000);
            fileData.data.push(request.data)
            let newData = JSON.stringify(fileData)

            writeFile('db.json', newData, function (error) {

                if (error) {
                    response.writeHead(500)
                    response.write("write file sign up error")
                    response.end()
                } else {
                    response.writeHead(200)
                    response.write("signupdone")
                    response.end()
                }
            })


        }
    })
})

app.get("getuser", function (request, response){
    let items = request.url.split("/")
    let userid = items[2]
    readFile('db.json', function (error, fileData) {
        if (error) {
            esponse.writeHead(500)
            response.write("reading file error")
            response.end()
        }
        else {
            fileData = fileData.toString()
            fileData = JSON.parse(fileData)

            let found = false;

            for (let x of fileData.data) {
                if (x.id == userid) {
                    found = true;
                    response.writeHead(200)
                    response.write(JSON.stringify(x))
                    response.end()
                }
            }
            if(!found){
               
                    response.writeHead(404)
                    response.write("user not found")
                    response.end()
                
            }

        }
    })

})


app.listen(3000, function () {
    console.log("app listening on port :", port)

})