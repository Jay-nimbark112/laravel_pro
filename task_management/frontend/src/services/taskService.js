import api from "../api/api";

// Get all task 

export const getTasks = () =>{
    return api.get("/tasks");
}

// Get Single task

export const getTask = (id) =>{
    return api.get(`/task/${id}`);
}


// create Task

export const createTask = (data) =>{
    return api.post("/tasks",data);
}

// update task

export const updateTask = (id,data) =>{
    return api.put(`/task/${id}`,data);
}


// Delete task

export const deleteTask = (id) => {
    return api.delete(`task${id}`);
}

