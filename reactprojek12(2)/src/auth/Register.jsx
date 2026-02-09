import React, { useState} from "react";
import { useNavigate } from "react-router-dom";

import axios from "axios";

function Register() {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [passwordConfirmation, setPasswordConfirmation] = useState("");
    const [validation, setValidation] = useState([]);

    const navigate = useNavigate();

    const registerHandler = async (e) => {
        e.preventDefault();

        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('password', password);
        formData.append('password_confirmation', passwordConfirmation);

        await axios.post('http://localhost:8000/api/register', formData)
        .then(()=> {
            navigate('/');
        })
        .catch((error) => {
            console.error(error.response);
            setValidation(error.response.data);
        })
    };

    return (
        <div classNameName="container" style={{ marginTop: "120px" }}>
            <div classNameName="row justify-content-center">
                <div classNameName="col-md-8">
                    <div classNameName="card border-0 rounded shadow-sm">
                        <div classNameName="card-body">
                            <h4 classNameName="fw-bold">HALAMAN REGISTER</h4>
                            <hr/>
                            <form onSubmit={registerHandler}>
                        <div classNameName="row">
                                    <div classNameName="col-md-6">
                                        <div classNameName="mb-3">
                                            <label classNameName="form-label">NAMA LENGKAP</label>
                                            <input type="text" classNameName="form-control" value={name} onChange={(e) => setName(e.target.value)} placeholder="Masukkan Nama Lengkap"/>
                                        </div>
                                        {
                                        validation.name && (
                                            <div classNameName="alert alert-danger">
                                                {validation.name[0]}
                                            </div>
                                        )
                                        }
                                    </div>
                                    <div classNameName="col-md-6">
                                        <div classNameName="mb-3">
                                            <label classNameName="form-label">ALAMAT EMAIL</label>
                                            <input type="email" classNameName="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Masukkan Alamat Email"/>
                                        </div>
                                        {
                                            validation.email && (
                                                <div classNameName="alert alert-danger">
                                                    {validation.email[0]}
                                                </div>
                                            )
                                        }
                                    </div>
                                </div>
                                <div classNameName="row">
                                    <div classNameName="col-md-6">
                                        <div classNameName="mb-3">
                                            <label classNameName="form-label">PASSWORD</label>
                                            <input type="password" classNameName="form-control" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Masukkan Password"/>
                                        </div>
                                        {
                                            validation.password && (
                                                <div classNameName="alert alert-danger">
                                                    {validation.password[0]}
                                                </div>
                                            )
                                        }
                                    </div>
                                    <div classNameName="col-md-6">
                                        <div classNameName="mb-3">
                                            <label classNameName="form-label">KONFIRMASI PASSWORD</label>
                                            <input type="password" classNameName="form-control" value={passwordConfirmation} onChange={(e) => setPasswordConfirmation(e.target.value)} placeholder="Masukkan Konfirmasi Password"/>
                                        </div>
                                    </div>
                                </div>
                                <button type="submit" classNameName="btn btn-primary">REGISTER</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )


}


export default Register;


