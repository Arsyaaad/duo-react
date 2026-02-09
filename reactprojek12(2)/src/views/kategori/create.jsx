//import useState
import { useState } from 'react';

//import useNavigate
import { useNavigate } from 'react-router-dom';

//import API
import api from '../../api';

export default function KategoriCreate() {

    //define state
    const [nama, setNama] = useState('');

    //state validation 
    const [errors, setErrors] = useState([]);

    //useNavigate
    const navigate = useNavigate();

    //method store post
    const storeKategori = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('nama', nama);

        //send data with API
        await api.post('/api/kategoris', formData)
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
                            <form onSubmit={storeKategori}>

                                <div classNameName="mb-3">
                                    <label classNameName="form-label fw-bold">Nama</label>
                                    <input type="text" classNameName="form-control" onChange={(e) => setNama(e.target.value)} placeholder="Nama Kategori"/>
                                    {
                                        errors.nama && (
                                            <div classNameName="alert alert-danger mt-2">
                                                {errors.nama[0]}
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