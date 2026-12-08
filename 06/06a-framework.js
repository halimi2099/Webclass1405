import { createServer } from "http"

function framework() {
    let controllers = []
    let app = {
        get: function (path, func) {
            controllers.push({ name: path, func: func })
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
                        if (request.url.startsWith("/" + item.name)) {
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