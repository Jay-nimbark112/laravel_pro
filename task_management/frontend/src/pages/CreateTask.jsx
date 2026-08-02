import { useState } from "react";
import { createTask } from "../services/taskService";
import Navbar from "../components/Navbar";

export default function CreateTask() {

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("Pending");
    const [dueDate, setDueDate] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            await createTask({
                title,
                description,
                status,
                due_date: dueDate,
            });

            alert("Task Created Successfully");

            setTitle("");
            setDescription("");
            setStatus("Pending");
            setDueDate("");

        } catch (error) {

            console.log(error);

        }

    };

  return (

    <>

        <Navbar />

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-6">


                    <div className="card shadow">

                        <div className="card-header bg-primary text-white">
                            <h3 className="mb-0">
                                Create Task
                            </h3>
                        </div>


                        <div className="card-body">


                            <form onSubmit={handleSubmit}>


                                {/* Title */}

                                <div className="mb-3">

                                    <label className="form-label">
                                        Task Title
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter task title"
                                        value={title}
                                        onChange={(e)=>setTitle(e.target.value)}
                                    />

                                </div>



                                {/* Description */}

                                <div className="mb-3">

                                    <label className="form-label">
                                        Description
                                    </label>

                                    <textarea
                                        className="form-control"
                                        rows="4"
                                        placeholder="Enter task description"
                                        value={description}
                                        onChange={(e)=>setDescription(e.target.value)}
                                    />

                                </div>



                                {/* Status */}

                                <div className="mb-3">

                                    <label className="form-label">
                                        Status
                                    </label>

                                    <select
                                        className="form-select"
                                        value={status}
                                        onChange={(e)=>setStatus(e.target.value)}
                                    >

                                        <option value="Pending">
                                            Pending
                                        </option>

                                        <option value="In Progress">
                                            In Progress
                                        </option>

                                        <option value="Completed">
                                            Completed
                                        </option>

                                    </select>

                                </div>



                                {/* Due Date */}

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



                                {/* Buttons */}

                                <div className="d-flex gap-2">


                                    <button
                                        type="submit"
                                        className="btn btn-primary w-50"
                                    >
                                        Create Task
                                    </button>


                                    <button
                                        type="button"
                                        className="btn btn-secondary w-50"
                                        onClick={()=>navigate("/dashboard")}
                                    >
                                        Cancel
                                    </button>


                                </div>


                            </form>


                        </div>


                    </div>


                </div>


            </div>


        </div>


    </>

);

}