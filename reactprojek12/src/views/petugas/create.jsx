//import useState
import { useState } from 'react';

//import useNavigate
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
//import API
import api from '../../api';

export default function PetugasCreate() {

    //define state
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');

    //state validation 
    const [errors, setErrors] = useState([]);

    //useNavigate
    const navigate = useNavigate();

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

    //method store post
    const storePetugas = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('name', name);
        formData.append('email', email);
        formData.append('password', password);
        formData.append('password_confirmation', passwordConfirmation);

        //send data with API
        await api.post('/api/petugas', formData)
            .then(() => {
                
                //set pesan sukses setelah data berhasil disimpan
                notifySuccess('Tambah petugas berhasil!');          
                //redirect to posts index setelah 2 detik
                setTimeout(() => {
                    navigate('/petugas');
                }, 2000);
            })
            .catch(error => {
                notifyError('Gagal tambah petugas, coba lagi.');
                //set errors response to state "errors"
                setErrors(error.response.data);
            })
    }

    return (
        <>
        <ToastContainer/>
        <div className="container mt-5">
            <button onClick={() => window.history.back()} className="btn btn-secondary">Kembali</button>                                    
            <div className="row">
                <div className="col-md-12">
                    <div className="card border-0 rounded shadow">
                        <div className="card-body">
                            <form onSubmit={storePetugas}>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Nama</label>
                                    <input type="text" className="form-control" onChange={(e) => setName(e.target.value)} placeholder="Nama"/>
                                    {
                                        errors.name && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.name[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Email</label>
                                    <input type="text" className="form-control" onChange={(e) => setEmail(e.target.value)} placeholder="Email"/>
                                    {
                                        errors.email && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.email[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Password</label>
                                    <input type="password" className="form-control" onChange={(e) => setPassword(e.target.value)} placeholder="Password"/>
                                    {
                                        errors.password && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.password[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Password Confirmation</label>
                                    <input type="password" className="form-control" onChange={(e) => setPasswordConfirmation(e.target.value)} placeholder="Konfirmasi Password"/>
                                    {
                                        errors.passwordConfirmation && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.passwordConfirmation[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <button type="submit" className="btn btn-md btn-primary rounded-sm shadow border-0">Save</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
} 