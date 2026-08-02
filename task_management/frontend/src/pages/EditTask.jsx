import { useState } from "react";
import { updateTask } from "../services/taskService";
import Navbar from "../components/Navbar";

export default function EditTask() {

    const taskId = 1;

    const [title, setTitle] = useState("Learn Laravel");
    const [description, setDescription] = useState("CRUD API");
    const [status, setStatus] = useState("Pending");
    const [dueDate, setDueDate] = useState("2026-08-20");

    const handleUpdate = async () => {

        try{

            await updateTask(taskId,{
                title,
                description,
                status,
                due_date: dueDate
            });

            alert("Task Updated Successfully");

        }catch(error){

            console.log(error);

        }

    };

    return (

    <>

        <Navbar />

        <div className="container mt-5">

            <div className="card shadow">

                <div className="card-header bg-warning">
                    <h2 className="mb-0">
                        Edit Task
                    </h2>
                </div>


                <div className="card-body">


                    <div className="mb-3">

                        <label className="form-label">
                            Title
                        </label>

                        <input
                            className="form-control"
                            value={title}
                            onChange={(e)=>setTitle(e.target.value)}
                        />

                    </div>



                    <div className="mb-3">

                        <label className="form-label">
                            Description
                        </label>

                        <textarea

                            className="form-control"

                            rows="4"

                            value={description}

                            onChange={(e)=>setDescription(e.target.value)}

                        />

                    </div>



                    <div className="mb-3">

                        <label className="form-label">
                            Status
                        </label>

                        <select

                            className="form-select"

                            value={status}

                            onChange={(e)=>setStatus(e.target.value)}

                        >

                            <option>Pending</option>

                            <option>In Progress</option>

                            <option>Completed</option>

                        </select>

                    </div>



                    <div className="mb-3">

                        <label className="form-label">
                            Due Date
                        </label>

                        <input

                            type="date"

                            className="form-control"

                            value={dueDate}

                            onChange={(e)=>setDueDate(e.target.value)}

                        />

                    </div>



                    <button

                        className="btn btn-warning"

                        onClick={handleUpdate}

                    >

                        Update Task

                    </button>


                </div>

            </div>

        </div>

    </>

);

}