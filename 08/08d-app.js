
import { framework } from "./07a-framework.js";
import { writeFile, readFile, unlink, rmdir } from "fs"
import jwt from "jsonwebtoken"
const secret = "fsfdsfsdfsdf"
const app = framework();
const port = 3000;

function checkUser(request, callback) {
    let user = request.headers.user
    let pass = request.headers.pass
    readFile("db.json", function (error, fileData) {
        if (error) {
            console.log("checkUser: error reading db.json", error)
            callback(error, false)
        }
        else {
            fileData = fileData.toString()
            fileData = JSON.parse(fileData)
            let found = false
            for (let i of fileData.data) {
                console.log(i)
                if (

                    i.name == user &&
                    i.pass == pass &&
                    i.type == "admin"

                ) {
                    found = true;
                    break;

                }

            }
            if (!found) {
                callback(null, false);
            }
            else {
                callback(null, true);
            }
        }
    })
}
app.get("token", function (request, response) {
    checkUser(request, function (error, resalt) {
        if (error) {
            response.writeHead(500)
            response.write("5001")
            console.log("5001")
            response.end()
        }
        else {
            if (resalt) { next() } else {
                response.writeHead(403)
                response.write("invalid user and/or pass")
                response.end()
            }
        }
    })

    function next() {
        let token = jwt.sign({ User: request.headers.user }, secret)
        response.writeHead(200)
        response.write(token)
        console.log(token)
        response.end()
    }
})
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
app.post("user", function (request, response) {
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
app.get("user", function (request, response) {
    let items = request.url.split("/")
    let userid = items[2]
    readFile('db.json', function (error, fileData) {
        if (error) {
            response.writeHead(500)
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
            if (!found) {

                response.writeHead(404)
                response.write("user not found")
                response.end()

            }
        }
    })
})

app.delete("user", function (request, response) {
    let items = request.url.split("/")
    let userid = items[2]

    let user = request.headers.user;
    let pass = request.headers.pass;

    console.log(userid)
    readFile("db.json", function (error, fileData) {
        if (error) {
            response.writeHead(500)
            response.write("error riding file")
            console.log("error riding file")
            response.end()
        } else {
            fileData = fileData.toString()
            fileData = JSON.parse(fileData)
            console.log(fileData.data.lenght)
            checkUser(request, function (error, result) {
                if (error) {
                    response.writeHead(500)
                    response.write("error to check")
                    console.log("error to check")
                    response.end()
                }
                else if (result === false) {
                    response.writeHead(403)
                    response.write("error to found")
                    console.log("error to found")
                    response.end()
                }
                else {
                    next()
                }
            })

            function next() {

                readFile("db.json", function (error, fileData) {
                    if (error) {
                        response.writeHead(500)
                        response.write("error riding file")
                        console.log("error riding file")
                        response.end()
                    } else {

                        fileData = fileData.toString()
                        fileData = JSON.parse(fileData)
                        let found = false;
                        for (let i = 0; i < fileData.data.length; i++) {

                            if (userid == fileData.data[i].id) {

                                found = true;
                                console.log(fileData.data[i])
                                fileData.data.splice(i, 1)

                            }
                        }
                        if (!found) {
                            response.writeHead(403)
                            response.write("error to found")
                            console.log("error to found")
                            response.end()
                        }

                        else {
                            fileData = JSON.stringify(fileData);
                            writeFile("db.json", fileData, function (error) {
                                if (error) {
                                    response.writeHead(500)
                                    response.write("error to paste data")
                                    console.log("error to paste data")
                                    response.end()
                                } else {
                                    response.writeHead(200)
                                    response.write("delete user done")
                                    console.log("delete user done")
                                    response.end()
                                }
                            })

                        }



                    }
                })
            }

        }
    })
})

app.put("user", function (request, response) {
    let items = request.url.split("/")
    let userid = request.data.id;
    console.log(userid)
    readFile("db.json", function (error, fileData) {
        if (error) {
            response.writeHead(500)
            response.write("error riding file")
            console.log("error riding file")
            response.end()
        } else {
            fileData = fileData.toString();
            fileData = JSON.parse(fileData)

            let found = false;
            for (let i = 0; i < fileData.data.length; i++) {

                if (userid == fileData.data[i].id) {
                    found = true;
                    fileData.data.splice(i, 1, request.data)
                }
            }
            if (!found) {
                response.writeHead(500)
                response.write("error to found")
                console.log("error to found")
                response.end()
            }
            else {
                fileData = JSON.stringify(fileData)
                writeFile("db.json", fileData, function (error) {
                    if (error) {
                        response.writeHead(500)
                        response.write("error to paste data")
                        console.log("error to paste data")
                        response.end()
                    } else {
                        response.writeHead(200)
                        response.write("updateUser done")
                        console.log("updateUser done")
                        response.end()
                    }
                })
            }
        }
    })
})
app.listen(3000, function () {
    console.log("app listening on port :", port)

})