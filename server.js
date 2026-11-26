
// Task Management REST API

// 1. Fake database
const tasks = [
    {
        id: 1,
        title: "Learn Node.js",
        status: "pending"
    },
    {
        id: 2,
        title: "Build REST API",
        status: "completed"
    },
    {
        id: 3,
        title: "Learn Express.js",
        status: "pending"
    }
];

// Generate unique IDs for newly created tasks
let nextTaskId = Math.max(...tasks.map(task => task.id)) + 1;


// 2. Import HTTP module
const http = require("node:http");

// 3. Create server
const server = http.createServer((req, res) => {

    const url = new URL(req.url, `http://${req.headers.host}`);
    const parts = url.pathname.split("/");

    // --------------------------------
    // GET /tasks - Fetch all tasks
    // --------------------------------

    if (req.method === "GET" && url.pathname === "/tasks") {

        res.writeHead(200, {
            "content-type": "application/json"
        });

        return res.end(JSON.stringify({
            message: "Tasks fetched successfully",
            data: tasks
        }));
    }

    // --------------------------------
    // GET /tasks/:id - Fetch one task
    // --------------------------------

    if (
        req.method === "GET" &&
        parts[1] === "tasks" &&
        parts.length === 3 &&
        parts[2] !== ""
    ) {

        const id = Number(parts[2]);

        if (!Number.isInteger(id) || id <= 0) {
            res.writeHead(400, {
                "content-type": "application/json"
            });

            return res.end(JSON.stringify({
                error: "Invalid task ID"
            }));
        }

        const task = tasks.find(task => task.id === id);

        if (!task) {
            res.writeHead(404, {
                "content-type": "application/json"
            });

            return res.end(JSON.stringify({
                error: "Task not found"
            }));
        }

        res.writeHead(200, {
            "content-type": "application/json"
        });

        return res.end(JSON.stringify({
            message: "Task fetched successfully",
            task: task
        }));
    }

    // --------------------------------
    // POST /tasks - Create a new task
    // --------------------------------

    if (req.method === "POST" && url.pathname === "/tasks") {

        let body = "";

        req.on("data", chunk => {
            body += chunk;
        });

        req.on("end", () => {

            try {

                const data = JSON.parse(body);

                // Validate incoming data
                if (
                    typeof data.title !== "string" ||
                    !data.title.trim() ||
                    (data.status !== "completed" && data.status !== "pending")
                ) {

                    res.writeHead(400, {
                        "content-type": "application/json"
                    });

                    return res.end(JSON.stringify({
                        error: "Invalid task data"
                    }));
                }

                // Create new task
                const newTask = {
                    id: nextTaskId++,
                    title: data.title.trim(),
                    status: data.status
                };

                tasks.push(newTask);

                res.writeHead(201, {
                    "content-type": "application/json"
                });

                return res.end(JSON.stringify({
                    message: "Task added successfully",
                    task: newTask
                }));

            } catch (error) {

                res.writeHead(400, {
                    "content-type": "application/json"
                });

                return res.end(JSON.stringify({
                    error: "Invalid JSON"
                }));
            }
        });

        return;
    }

    // --------------------------------
    // DELETE /tasks/:id - Delete a task
    // --------------------------------

    if (
        req.method === "DELETE" &&
        parts[1] === "tasks" &&
        parts.length === 3 &&
        parts[2] !== ""
    ) {

        const id = Number(parts[2]);

        // Validate ID
        if (!Number.isInteger(id) || id <= 0) {

            res.writeHead(400, {
                "content-type": "application/json"
            });

            return res.end(JSON.stringify({
                error: "Invalid task ID"
            }));
        }

        // Find task
        const task = tasks.find(task => task.id === id);

        if (!task) {

            res.writeHead(404, {
                "content-type": "application/json"
            });

            return res.end(JSON.stringify({
                error: "Task not found"
            }));
        }

        // Find task index
        const index = tasks.findIndex(task => task.id === id);

        // Remove task from array
        tasks.splice(index, 1);

        res.writeHead(200, {
            "content-type": "application/json"
        });

        return res.end(JSON.stringify({
            message: "Task deleted successfully",
            deletedTask: task,
            data: tasks
        }));
    }

    //--------------------------------
    //PUT REQUEST
    //--------------------------------

    if(req.method === "PUT" && parts[1] === "tasks" && parts.length === 3 && parts[2] !== ""){

        const id = Number(parts[2]);

        // checking id 
        if(!Number.isInteger(id) || id<=0){
            res.writeHead(400 , {
                "content-type" : "application/json"
            });

            return res.end(JSON.stringify({
                "message" : "invalid task id"
            }));
        }

        const task = tasks.find((task) => task.id === id);

        if(!task){
            res.writeHead(404 , {
                "content-type" : "application/json"
            });

            return res.end(JSON.stringify({
                "message" : "task not found"
            }));
        }

        let body = "";

        req.on("data" , chunk => {
            body += chunk;
        });

        req.on("end" , () => {

            try{

                const data = JSON.parse(body);

                if(typeof data.title !== "string" || 
                !data.title.trim() || 
                (data.status !== "completed" && data.status !== "pending")){

                    res.writeHead(400 ,  {
                        "content-type" : "application/json"
                    });

                    return res.end(JSON.stringify({
                        message : "invalid data"
                    }));
                }

                const updatedTask = {
                    id : id ,
                    title : data.title.trim() ,
                    status  : data.status
                }

                const index = tasks.findIndex((task) => task.id === id);
                
                //using splice for updating task 
                tasks.splice(index , 1 , updatedTask);
                //tasks.splice(index, deleteCount, newItem);
                //splice() is used when you want to modify an array by adding, removing, or replacing elements at specific positions.
                // splice modifies into original array .

                res.writeHead(200 , {
                    "content-type" : "application/json"
                });

                return res.end(JSON.stringify({
                    "message" : "data replaced successfully" ,
                     "data" : tasks
                }));
           }
            catch{

                res.writeHead(400 , {
                    "content-type" : "application/json"
                });

                return res.end(JSON.stringify({
                    "message" : "invalid json" ,
                    
                }));

            }
        });

          // IMPORTANT: Prevent execution of final 404 handler
        return;
    }

    // -------------------------------
    //Patch request 
    //--------------------------------
    if(req.method === "PATCH" && parts[1] === "tasks" && parts.length === 3 && parts[2] !== "" ){

        // to abstract id number from the url
        const id  = Number(parts[2]);

        if( !Number.isInteger(id) || id <= 0){

            res.writeHead(400 , {
                "content-type" : "application/json"
            });

            return res.end(JSON.stringify({
                error : "invalid task id"
            }));
        }

        const task = tasks.find((task) => task.id === id);

        if(!task){
            res.writeHead(404 , {
                "content-type" : "application/json"
            });

            return res.end(JSON.stringify({
                error : "task not found"
            })); 
        }

        let body = "";

        req.on("data" , chunk => {
            body += chunk
        });

        req.on("end" , () => {

             try {

                const data = JSON.parse(body);

                //check that at least one valid field is provided 
                const allowedFields = ["title" , "status"];
                const providedFields = Object.keys(data);  // this will only gives fields , not the data of the field.

                if(providedFields.length === 0 || providedFields.some(field => !allowedFields.includes(field))){
                    res.writeHead(400, {
                    "content-type": "application/json"
                });

                return res.end(JSON.stringify({
                    error: "Provide valid fields: title or status"
                }));
                }

                //validate title only if provided 
                if(Object.hasOwn(data , "title") && (typeof data.title !== "string" || !data.title.trim())){
                    res.writeHead(400, {
                    "content-type": "application/json"
                });

                return res.end(JSON.stringify({
                    error: "Invalid title"
                }));
                }

                //validate only status 
                if(Object.hasOwn(data , "status") && data.status !== "completed" && data.status !== "pending"){
                    res.writeHead(400, {
                    "content-type": "application/json"
                });

                return res.end(JSON.stringify({
                    error: "Invalid status"
                }));
                }

                //update only the provided fields 
                if(Object.hasOwn(data , "title")){
                    task.title = data.title.trim();
                }

                if(Object.hasOwn(data , "status")){
                    task.status = data.status.trim();
                }

                res.writeHead(200, {
                "content-type": "application/json"
            });

            return res.end(JSON.stringify({
                message: "Task updated successfully",
                data: task
            }));

                
            }
            catch(error) {
                res.writeHead(400, {
                "content-type": "application/json"
            });

            return res.end(JSON.stringify({
                error: "Invalid JSON"
            }));
        

            }
        });

        return ;

}

    // --------------------------------
    // 404 - Route not found
    // --------------------------------

    res.writeHead(404, {
        "content-type": "application/json"
    });

    return res.end(JSON.stringify({
        error: "Route not found"
    }));

});

// 4. Start server
server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
