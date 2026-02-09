//import hook react
import React, { useState, useEffect } from 'react';


//import hook useHitory from react router dom
import { useNavigate } from 'react-router';

//import axios
import axios from 'axios';


function Login() {


    //define state
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


    //define state validation
    const [validation, setValidation] = useState([]);


    //define history
    const navigate = useNavigate();


    //hook useEffect
    useEffect(() => {


        //check token
        if(localStorage.getItem('token')) {


            //redirect page dashboard
            navigate('/dashboard');
        }
    }, []);


    //function "loginHanlder"
    const loginHandler = async (e) => {
        e.preventDefault();
       
        //initialize formData
        const formData = new FormData();


        //append data to formData
        formData.append('email', email);
        formData.append('password', password);


        //send data to server
        await axios.post('http://localhost:8000/api/login', formData)
        .then((response) => {


            //set token on localStorage
            localStorage.setItem('token', response.data.token);
            localStorage.setItem('is_administrator', response.data.user.is_administrator.toString());


            //redirect to dashboard
            navigate('/dashboard');
        })
        .catch((error) => {


            //assign error to state "validation"
            setValidation(error.response.data);
        })
    };


    return (
        
    <div classNameName="login-page">
        <h1></h1>
            <div classNameName="row justify-content-center">
                <div classNameName="col-md-4">
                    <div classNameName="card border-0 rounded shadow-sm">
                        <div classNameName="card-body">
                            <h4 classNameName="fw-bold">HALAMAN LOGIN</h4>
                            <hr/>
                            {
                                validation.message && (
                                    <div classNameName="alert alert-danger">
                                        {validation.message}
                                    </div>
                                )
                            }
                            <form onSubmit={loginHandler}>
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
                                    Tidak punya akun?<a href="/register"> Register</a>                             
                                    <div classNameName="d-grid gap-2">
                                    <button type="submit" classNameName="btn btn-primary">LOGIN</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )


}


export default Login;


