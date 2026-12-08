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
                    request.data=data
                    request.mykey="salam!"
                    for (let item of controllers) {
                        let found = false;
                        if (request.url.startsWith("/" + item.name)) {
                            found = true;
                            item.func(request, response)
                            break;
                        }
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