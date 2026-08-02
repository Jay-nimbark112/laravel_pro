import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/authService";

export default function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();

        try {

            const res = await login({
                email,
                password,
            });

            localStorage.setItem("token", res.data.token);

            navigate("/dashboard");

        } catch (error) {

            alert(
                error.response?.data?.message || "Login Failed"
            );

        }
    };

    return (

    <>

        <div className="container mt-5">

            <div className="row justify-content-center">


                <div className="col-md-5">


                    <div className="card shadow">


                        <div className="card-header bg-primary text-white text-center">

                            <h3 className="mb-0">
                                Login
                            </h3>

                        </div>



                        <div className="card-body">


                            <form onSubmit={handleLogin}>


                                <div className="mb-3">

                                    <label className="form-label">
                                        Email
                                    </label>

                                    <input

                                        type="email"

                                        className="form-control"

                                        placeholder="Enter email"

                                        value={email}

                                        onChange={(e) =>
                                            setEmail(e.target.value)
                                        }

                                    />

                                </div>



                                <div className="mb-3">

                                    <label className="form-label">
                                        Password
                                    </label>

                                    <input

                                        type="password"

                                        className="form-control"

                                        placeholder="Enter password"

                                        value={password}

                                        onChange={(e) =>
                                            setPassword(e.target.value)
                                        }

                                    />

                                </div>



                                <button

                                    type="submit"

                                    className="btn btn-primary w-100"

                                >

                                    Login

                                </button>



                            </form>


                        </div>


                    </div>


                </div>


            </div>


        </div>

    </>

);
}