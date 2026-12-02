
// Task Management REST API using Express.js

const express = require("express");
const mongoose = require("mongoose");
const morgan = require("morgan");
const helmet = require("helmet");
const cors = require("cors");

// introducing schema for this taskManagement API

const taskSchema = new mongoose.Schema({
    title : {
        type : String ,
        required : true ,
        trim : true
    },
    status : {
        type : String ,
        enum : ["pending" , "completed"] ,
        default : "pending"
    }
},
{
    timestamps : true
});

//creating MOdel : 
const Task = mongoose.model("Task" , taskSchema);

//now , we already craeted model so task.create allows to create and save in mongodb.
 
async function createSampleTask(){
    try{
        const task = await Task.create({
            title : "Learn Mongodb" ,
            status : "pending"
        });
        console.log("Task created : " , task);
    }
    catch(error){
        console.log("Error : " , error.message);
    }
}

//mongodb:// - conection portal
//127.0.0.1 - my own computer 
//27017 - mongodb default port
// TaskManagement  - database name.

//Instead of manually doing both : 1.connecting mongodb 2.listening to server , do this 2 in 1 function
async function startServer(){
    try{
        await mongoose.connect(
            "mongodb://127.0.0.1:27017/TaskManagement"
        );
        console.log("Mongodb connected Successfully");
        app.listen(PORT , () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    }
    catch(error){
        console.log("Mongodb connection failed : " , error.message);
    }
}

// function call
startServer();

const app = express();
app.use(morgan("dev"));
app.use(helmet());
app.use(cors({
    // specific frontend url
    origin : "http://localhost:5173"
}))
const PORT = 3000;


// Middleware
app.use(express.json());

// Helper: validate task ID
function isValidId(id) {
    return Number.isInteger(id) && id > 0;
}

// Helper: validate task data
function isValidTaskData(data) {
    if (
        data === null ||
        typeof data !== "object" ||
        Array.isArray(data)
    ) {
        return false;
    }

    const allowedFields = ["title", "status"];
    const fields = Object.keys(data);

    if (
        fields.length !== 2 ||
        fields.some(field => !allowedFields.includes(field))
    ) {
        return false;
    }

    return (
        typeof data.title === "string" &&
        data.title.trim() !== "" &&
        (data.status === "completed" || data.status === "pending")
    );
}

// GET /
app.get("/", (req, res) => {
    return res.status(200).json({
        message: "Welcome to Express server"
    });
});


// GET /tasks from database
app.get("/tasks" , async(req , res) => {
    try{
    const tasks = await Task.find();
    return res.status(200).json({
        "message" : "task found" ,
        "tasks" : tasks
    });
    }
    catch(error){
        console.log("tasks not found : " , error.message);
        return res.status(500).json({
            "message" : "internal server error" ,
            "error" : error.message
        });
    }
    
});

// GET /tasks/:id
app.get("/tasks/:id", async (req, res) => {
    const id = req.params.id;

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({
            "message" : "invalid id"
        });
    };

    try{
        const newTask = await Task.findById(id);

        if(!newTask){
            return res.status(404).json({
            message: "Task not found"
        });
        }

        return res.status(200).json({
            "message" : "request successfull" ,
            task : newTask
        });
    }
    catch(error){
        return res.status(500).json({
            error : error.message
        });
    }
});

// POST /tasks
app.post("/tasks", async(req, res) => {
    const data = req.body;
    if (!isValidTaskData(data)) {
        return res.status(400).json({
            error: "Provide a valid title and status"
        });
    }

    try{

    const newTask = await Task.create({
            title : data.title ,
            status : data.status
        });
        console.log("task created : " , newTask);
        return res.status(201).json({
            "message" : "task created successfully" ,
            task : newTask
        });
    }
    catch(error){
        return res.status(500).json({
            "error" : error.message 
    })
};
});

// PUT /tasks/:id - replaces the task

app.put("/tasks/:id", async(req, res) => {
    const id = req.params.id;
    const data = req.body;
    const title = data.title;
    const status = data.status;

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({
            message : "invalid id"
        });
    }

    try{

    const newTask = await Task.findByIdAndUpdate(
        id ,
        {title , status} ,
        {new : true , runValidators : true}
        //new returns updated document
        //runValidators : applies your schema validation
    );

     if(!newTask){
            return res.status(404).json({
            message: "Task not found"
            });
    };

    return res.status(200).json({
        message : "replaced successfully" ,
        task : newTask
    });
}
catch(error){
    return res.status(500).json({
        error : error.message
    })
}
});

// PATCH /tasks/:id
app.patch("/tasks/:id", async(req, res) => {
    const id = req.params.id;

    if(!mongoose.Types.ObjectId.isValid(id)){
        return res.status(404).json({
            error : "invalid id"
        });
    }

    try {

        const data = req.body;
        
        //validating data  : 
        
        if(data === null || 
            typeof data !== "object" || 
            Array.isArray(data) || Object.keys(data).length === 0 || 
            Object.keys(data).some(field => !["title" , "status"].includes(field)) || 
            (data.title !== undefined && (typeof data.title !== "string" || 
            data.title.trim() === "")) ||  (data.status !== undefined &&
            !["pending", "completed"].includes(data.status))){

            return res.status(400).json({
                  message: "Invalid data"
            });

        }

        const newTask = await Task.findByIdAndUpdate(
            id , 
            {$set : req.body},
            { new: true, runValidators: true }
        );

        if(!newTask){
            return res.status(404).json({
            message: "Task not found"
            });
        }

        return res.status(200).json({
            message : "task updated successfully" ,
            task : newTask 
        });
    }
    catch(error){

        return res.status(500).json({
            error : error.message
        });
    }

});

// DELETE /tasks/:id
app.delete("/tasks/:id", async (req, res) => {
    const id = req.params.id;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({
            error: "Invalid task ID"
        });
    }

    try {
        // here Task is the model name.
        const deletedTask =  await Task.findByIdAndDelete(id);

        if(!deletedTask){
            return res.status(404).json({
                "message" : "Task not found"
            });
        }

        return res.status(200).json({
            "message" : "task deleted successfully" ,
           "deletedTask" : deletedTask
        });

    }
    catch(error){
        return res.status(500).json({
            "error" : error.message
        });
    }
});

// Handle unknown routes
app.use((req, res) => {
    return res.status(404).json({
        error: "Route not found"
    });
});

// Start server
// app.listen(PORT, () => {
//     console.log(`Server running on http://localhost:${PORT}`);
// });
