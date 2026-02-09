//import useState
import { useState, useEffect } from 'react';

//import useNavigate
import { useNavigate, useParams } from 'react-router-dom';

//import API
import api from '../../api';

export default function KategoriEdit() {

    //define state
    const [nama, setNama] = useState('');
    
    //state validation
    const [errors, setErrors] = useState([]);

    //useNavigate
    const navigate = useNavigate();

    //destruct ID
    const { id } = useParams();

    //method fetchDetailPost
    const fetchDetailKategori = async () => {
        
        //fetch data
        await api.get(`/api/kategoris/${id}`)
            .then(response => {
                
                //assign to state
                setNama(response.data.data.nama);
            
            })
    }

    //hook useEffect
    useEffect(() => {
        
        //call method "fetchDetailPost"
        fetchDetailKategori();

    }, []);

    //method update post
    const updateKategori = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('nama', nama);
        formData.append('_method', 'PUT')

        //send data with API
        await api.post(`/api/kategoris/${id}`, formData)
            .then(() => {
                
                //redirect to posts index
                navigate('/kategoris');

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
                            <form onSubmit={updateKategori}>

                                <div classNameName="mb-3">
                                    <label classNameName="form-label fw-bold">Nama</label>
                                    <input type="text" classNameName="form-control" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama"/>
                                    {
                                        errors.nama && (
                                            <div classNameName="alert alert-danger mt-2">
                                                {errors.nama[0]}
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