import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";

function Register() {
    // State management
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirmation, setPasswordConfirmation] = useState("");
    const [validation, setValidation] = useState([]);
    const [errors, setErrors] = useState([]);

    const navigate = useNavigate();

    // Notification handlers
    const notifyError = (message) => {
        toast.error(message, {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "colored",
        });
    };

    const notifySuccess = (message) => {
        toast.success(message, {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: true,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "colored",
        });
    };

    const registerHandler = async (e) => {
        e.preventDefault();
        setValidation([]);
        setErrors([]);

        // Frontend validation
        if (password !== passwordConfirmation) {
            setErrors({ passwordConfirmation: ["Password dan konfirmasi password harus sama."] });
            return;
        }

        const formData = new FormData();
        formData.append("name", name);
        formData.append("email", email);
        formData.append("password", password);
        formData.append("password_confirmation", passwordConfirmation);

        try {
            await axios.post("http://localhost:8000/api/register", formData);
            notifySuccess("Registrasi berhasil!");
            navigate("/");
        } catch (error) {
            notifyError("Registrasi gagal. Silakan coba lagi.");
            if (error.response) {
                setValidation(error.response.data);
                setErrors(error.response.data);
            }
        }
    };

    return (
        <>
            <ToastContainer />
            <div className="container d-flex align-items-center justify-content-center" style={{ minHeight: "100vh" }}>
                <div className="card border-0 shadow-lg p-4" style={{ width: "100%", maxWidth: "600px" }}>
                    <h4 className="fw-bold text-center mb-4">REGISTER</h4>
                    <form onSubmit={registerHandler}>
                        {validation.message && (
                            <div className="alert alert-danger text-center">{validation.message}</div>
                        )}
                        <div className="mb-3">
                            <label className="form-label">Nama Lengkap</label>
                            <input
                                type="text"
                                className="form-control"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Masukkan nama lengkap"
                            />
                            {validation.name && <div className="text-danger mt-1">{validation.name[0]}</div>}
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Alamat Email</label>
                            <input
                                type="email"
                                className="form-control"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Masukkan alamat email"
                            />
                            {validation.email && <div className="text-danger mt-1">{validation.email[0]}</div>}
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Password</label>
                            <input
                                type="password"
                                className="form-control"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="Masukkan password"
                            />
                            {errors.password && <div className="text-danger mt-1">{errors.password[0]}</div>}
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Konfirmasi Password</label>
                            <input
                                type="password"
                                className="form-control"
                                value={passwordConfirmation}
                                onChange={(e) => setPasswordConfirmation(e.target.value)}
                                placeholder="Masukkan konfirmasi password"
                            />
                            {errors.passwordConfirmation && (
                                <div className="text-danger mt-1">{errors.passwordConfirmation[0]}</div>
                            )}
                        </div>
                        <button type="submit" className="btn btn-primary w-100">
                            Daftar
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}

export default Register;
