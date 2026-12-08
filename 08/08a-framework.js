import { createServer } from "http"

function framework() {
    let controllers = []
    let app = {
        get: function (path, func) {
            controllers.push({ method: "GET", name: path, func: func })
        },
        post: function (path, func) {
            controllers.push({ method: "POST", name: path, func: func })
        },
        put: function (path, func) {
            controllers.push({ method: "PUT", name: path, func: func })
        },
        delete: function (path, func) {
            controllers.push({ method: "DELETE", name: path, func: func })
        },
        listen: function (port, usercallback) {
            function serverCallback(request, response) {
                console.log("--------------------------")
                console.log("user url :", request.url)


                let data = ""
                request.on("data", function (part) {
                    data = data + part;
                })
                request.on("end", function () {
                    try {
                        request.data = JSON.parse(data);
                    }
                    catch (e) {
                        console.log("(framework) data is not a valid JSON.");
                        request.data = data;
                    }

                    request.mykey = "salam!"
                    let found = false;
                    for (let item of controllers) {
                        if (request.url.startsWith("/" + item.name) && item.method == request.method) {
                            found = true;
                            item.func(request, response)
                            break;
                        }
                    }
                    if (!found) {
                        console.log("path not found.");
                    }
                })


            }
            let server = createServer(serverCallback)
            server.listen(port, usercallback)

        }

    }
    return app
}

export { framework }