//import useState
import { useState } from 'react';

//import useNavigate
import { useNavigate } from 'react-router-dom';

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
                
                //redirect to posts index
                navigate('/petugas');

            })
            .catch(error => {
                
                //set errors response to state "errors"
                setErrors(error.response.data);
            })
    }

    return (
        <div classNameName="container mt-5">
            <div classNameName="row">
                <div classNameName="col-md-12">
                    <div classNameName="card border-0 rounded shadow">
                        <div classNameName="card-body">
                            <form onSubmit={storePetugas}>

                                <div classNameName="mb-3">
                                    <label classNameName="form-label fw-bold">Nama</label>
                                    <input type="text" classNameName="form-control" onChange={(e) => setName(e.target.value)} placeholder="Nama"/>
                                    {
                                        errors.name && (
                                            <div classNameName="alert alert-danger mt-2">
                                                {errors.name[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div classNameName="mb-3">
                                    <label classNameName="form-label fw-bold">Email</label>
                                    <input type="text" classNameName="form-control" onChange={(e) => setEmail(e.target.value)} placeholder="Email"/>
                                    {
                                        errors.email && (
                                            <div classNameName="alert alert-danger mt-2">
                                                {errors.email[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div classNameName="mb-3">
                                    <label classNameName="form-label fw-bold">Password</label>
                                    <input type="text" classNameName="form-control" onChange={(e) => setPassword(e.target.value)} placeholder="Password"/>
                                    {
                                        errors.password && (
                                            <div classNameName="alert alert-danger mt-2">
                                                {errors.password[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div classNameName="mb-3">
                                    <label classNameName="form-label fw-bold">Password Confirmation</label>
                                    <input type="text" classNameName="form-control" onChange={(e) => setPasswordConfirmation(e.target.value)} placeholder="Konfirmasi Password"/>
                                    {
                                        errors.passwordConfirmation && (
                                            <div classNameName="alert alert-danger mt-2">
                                                {errors.passwordConfirmation[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <button type="submit" classNameName="btn btn-md btn-primary rounded-sm shadow border-0">Save</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
} 