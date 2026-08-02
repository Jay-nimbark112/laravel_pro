import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { getTasks, deleteTask } from "../services/taskService";
import { logout } from "../services/authService";

import Navbar from "../components/Navbar";

export default function Dashboard() {

    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        loadTasks();
    }, []);

    // Load all tasks
    const loadTasks = async () => {
        try {
            const res = await getTasks();
            setTasks(res.data.tasks);
        } catch (error) {
            console.log(error);
        }
    };

    // Delete task
    const handleDelete = async (id) => {

        if (!window.confirm("Are you sure you want to delete this task?")) {
            return;
        }

        try {
            await deleteTask(id);
            alert("Task Deleted Successfully");
            loadTasks();
        } catch (error) {
            console.log(error);
        }
    };

    // Logout
    const handleLogout = async () => {
        try {

            await logout();

            localStorage.removeItem("token");

            alert("Logged Out Successfully");

            navigate("/login");

        } catch (error) {
            console.log(error);
        }
    };

 return (
    <>
        <Navbar />

        <div className="container mt-4">

            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2>My Tasks create</h2>

                <button
                    className="btn btn-success"
                    onClick={() => navigate("/create-task")}
                >
                    + Create Task
                </button>
            </div>

            {/* Search & Filter */}

            <div className="row g-3 mb-4">

                <div className="col-md-4">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search Task..."
                    />
                </div>

                <div className="col-md-3">
                    <select className="form-select">
                        <option>All Status</option>
                        <option>Pending</option>
                        <option>In Progress</option>
                        <option>Completed</option>
                    </select>
                </div>

                <div className="col-md-3">
                    <select className="form-select">
                        <option>Newest</option>
                        <option>Oldest</option>
                    </select>
                </div>

                <div className="col-md-2">
                    <button className="btn btn-primary w-100">
                        Search
                    </button>
                </div>

            </div>

            {/* Task List */}

            {tasks.length === 0 ? (

                <div className="alert alert-warning">
                    No Tasks Found
                </div>

            ) : (

                tasks.map((task) => (

                    <div
                        key={task.id}
                        className="card shadow-sm mb-3"
                    >
                        <div className="card-body">

                            <h4>{task.title}</h4>

                            <p>
                                <strong>Description:</strong>{" "}
                                {task.description}
                            </p>

                            <p>
                                <strong>Status:</strong>{" "}
                                <span className="badge bg-primary">
                                    {task.status}
                                </span>
                            </p>

                            <p>
                                <strong>Due Date:</strong>{" "}
                                {task.due_date}
                            </p>

                            <button
                                className="btn btn-warning me-2"
                                onClick={() =>
                                    navigate(`/edit-task/${task.id}`)
                                }
                            >
                                Edit
                            </button>

                            <button
                                className="btn btn-danger"
                                onClick={() => handleDelete(task.id)}
                            >
                                Delete
                            </button>

                        </div>
                    </div>

                ))

            )}

        </div>
    </>
);
}