import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/authService";

export default function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        password_confirmation: "",
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setErrors({});

        try {

            const response = await register(formData);

            localStorage.setItem("token", response.data.token);

            alert("Registration Successful");

            navigate("/dashboard");

        } catch (error) {

            if (error.response?.status === 422) {
                setErrors(error.response.data.errors);
            } else {
                alert(error.response?.data?.message || "Registration Failed");
            }

        }

    };

    return (
        <div
            style={{
                width: "400px",
                margin: "50px auto",
                padding: "20px",
                border: "1px solid #ddd",
                borderRadius: "10px",
            }}
        >
            <h2>Register</h2>

            <form onSubmit={handleSubmit}>

                <div style={{ marginBottom: "15px" }}>
                    <label>Name</label>

                    <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        style={{ width: "100%", padding: "8px" }}
                    />

                    {errors.name && (
                        <small style={{ color: "red" }}>
                            {errors.name[0]}
                        </small>
                    )}
                </div>

                <div style={{ marginBottom: "15px" }}>
                    <label>Email</label>

                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        style={{ width: "100%", padding: "8px" }}
                    />

                    {errors.email && (
                        <small style={{ color: "red" }}>
                            {errors.email[0]}
                        </small>
                    )}
                </div>

                <div style={{ marginBottom: "15px" }}>
                    <label>Password</label>

                    <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={handleChange}
                        style={{ width: "100%", padding: "8px" }}
                    />

                    {errors.password && (
                        <small style={{ color: "red" }}>
                            {errors.password[0]}
                        </small>
                    )}
                </div>

                <div style={{ marginBottom: "15px" }}>
                    <label>Confirm Password</label>

                    <input
                        type="password"
                        name="password_confirmation"
                        value={formData.password_confirmation}
                        onChange={handleChange}
                        style={{ width: "100%", padding: "8px" }}
                    />
                </div>

                <button
                    type="submit"
                    style={{
                        width: "100%",
                        padding: "10px",
                    }}
                >
                    Register
                </button>

            </form>

            <p style={{ marginTop: "20px" }}>
                Already have an account?{" "}
                <Link to="/login">Login</Link>
            </p>
        </div>
    );
}