//import hook react
import React, { useState, useEffect } from 'react';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
//import hook useNavigate from react router dom
import { useNavigate } from 'react-router';

//import axios
import axios from 'axios';

function Login() {
  //define state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [validation, setValidation] = useState([]);

  //define history
  const navigate = useNavigate();

  const notifyError = (message) => {
    toast.error(message, {
      position: 'top-right',
      autoClose: 3000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: 'colored',
    });
  };

  const notifySuccess = (message) => {
    toast.success(message, {
      position: 'top-right',
      autoClose: 3000,
      hideProgressBar: true,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      theme: 'colored',
    });
  };

  //hook useEffect
  useEffect(() => {
    //check token
    if (localStorage.getItem('token')) {
      //redirect page dashboard
      navigate('/dashboard');
    }
  }, []);

  const loginHandler = async (e) => {
    e.preventDefault();

    //initialize formData
    const formData = new FormData();

    //append data to formData
    formData.append('email', email);
    formData.append('password', password);

    try {
      //send data to server
      const response = await axios.post('http://localhost:8000/api/login', formData);

      //set token on localStorage
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('is_administrator', response.data.user.is_administrator.toString());

      //set pesan sukses setelah login berhasil
      notifySuccess('Login successful!');
      // setSuccessMessage('Login Berhasil!');

      //redirect to posts index setelah 2 detik
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    } catch (error) {
      //assign error to state "validation"
      notifyError('Login failed. Please try again.');
      setValidation(error.response.data);
    }
  };

  return (
    <>
      <ToastContainer />
      <div className="login-page d-flex align-items-center justify-content-center" style={{ height: '100vh' }}>
        <div className="col-md-6">
          <div className="card border-0 rounded shadow-lg" style={{ minHeight: '450px' }}>
            <div className="card-header text-center  text-blue">
              <img src="/logo.png" alt="Logo SMK IT Baitul Aziz" style={{ height: '50px' }} className="me-2" />
              <h5 className="mb-0">Inventaris SMK IT Baitul Aziz</h5>
            </div>
            <div className="card-body">
              <h4 className="fw-bold text-center">LOGIN</h4>
              <hr />
              {validation.message && <div className="alert alert-danger">{validation.message}</div>}
              <form onSubmit={loginHandler}>
                <div className="mb-3">
                  <label className="form-label">ALAMAT EMAIL</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Masukkan Alamat Email"
                  />
                </div>
                {validation.email && (
                  <div className="alert alert-danger">{validation.email[0]}</div>
                )}
                <div className="mb-3">
                  <label className="form-label">PASSWORD</label>
                  <input
                    type="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan Password"
                  />
                </div>
                {validation.password && (
                  <div className="alert alert-danger">{validation.password[0]}</div>
                )}
                Tidak punya akun?
                <a href="/register"> Register</a>
                <div className="d-grid gap-2 mt-3">
                  <button type="submit" className="btn btn-primary">
                    LOGIN
                  </button>
                </div>
                {/* Menampilkan Pesan Sukses */}
                {successMessage && (
                  <div className="alert alert-success mt-3">{successMessage}</div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
