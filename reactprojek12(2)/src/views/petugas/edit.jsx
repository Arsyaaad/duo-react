//import useState
import { useState, useEffect } from 'react';

//import useNavigate
import { useNavigate, useParams } from 'react-router-dom';

//import API
import api from '../../api';

export default function PetugasEdit() {

    //define state
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordConfirmation, setPasswordConfirmation] = useState('');
    
    //state validation
    const [errors, setErrors] = useState([]);

    //useNavigate
    const navigate = useNavigate();

    //destruct ID
    const { id } = useParams();

    //method fetchDetailPost
    const fetchDetailPetugas = async () => {
        
        //fetch data
        await api.get(`/api/petugas/${id}`)
            .then(response => {
                
                //assign to state
                setName(response.data.data.name);
                setEmail(response.data.data.email);
                setPassword(response.data.data.password);
                setPasswordConfirmation(response.data.data.passwordConfirmation);

            })
    }

    //hook useEffect
    useEffect(() => {
        
        //call method "fetchDetailPost"
        fetchDetailPetugas();

    }, []);

    //method update post
    const updatePetugas = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('name', name);
        formData.append('email', email);
        formData.append('password', password);
        formData.append('password_confirmation', passwordConfirmation);
        formData.append('_method', 'PUT')

        //send data with API
        await api.post(`/api/petugas/${id}`, formData)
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
                            <form onSubmit={updatePetugas}>

                            <div classNameName="mb-3">
                                    <label classNameName="form-label fw-bold">Nama</label>
                                    <input type="text" classNameName="form-control" value={name} onChange={(e) => setName(e.target.value)} placeholder="Nama"/>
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
                                    <input type="text" classNameName="form-control" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email"/>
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
                                    <input type="text" classNameName="form-control" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password"/>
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
                                    <input type="text" classNameName="form-control" value={passwordConfirmation} onChange={(e) => setPasswordConfirmation(e.target.value)} placeholder="Konfirmasi Password"/>
                                    {
                                        errors.passwordConfirmation && (
                                            <div classNameName="alert alert-danger mt-2">
                                                {errors.passwordConfirmation[0]}
                                            </div>
                                        )
                                    }
                                </div>
                                <button type="submit" classNameName="btn btn-md btn-primary rounded-sm shadow border-0">Update</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}