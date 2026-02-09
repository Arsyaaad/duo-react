//import useState
import { useState } from 'react';

//import useNavigate
import { useNavigate } from 'react-router-dom';

//import API
import api from '../../api';

export default function SiswaCreate() {

    //define state
    const [nama, setNama] = useState('');
    const [kelas, setKelas] = useState('');
    const [jurusan, setJurusan] = useState('');
    const [image, setImage] = useState('');

    //state validation 
    const [errors, setErrors] = useState([]);

    //useNavigate
    const navigate = useNavigate();

    // Method handle file change
    const handleFileChange = (e) => {
        setImage(e.target.files[0]);
    };

    //method store post
    const storeSiswa = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('nama', nama);
        formData.append('kelas', kelas);
        formData.append('jurusan', jurusan);
        formData.append('image', image);


        //send data with API
        await api.post('/api/siswas', formData)
            .then(() => {
                
                //redirect to posts index
                navigate('/siswas');

            })
            .catch(error => {
                
                //set errors response to state "errors"
                setErrors(error.response.data);
            })
    }

    return (
        <div className="container mt-5">
            <div className="row">
                <div className="col-md-12">
                    <div className="card border-0 rounded shadow">
                        <div className="card-body">
                            <form onSubmit={storeSiswa}>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Nama</label>
                                    <input type="text" className="form-control" onChange={(e) => setNama(e.target.value)} placeholder="Nama"/>
                                    {
                                        errors.nama && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.nama[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Kelas</label>
                                    <input type="text" className="form-control" onChange={(e) => setKelas(e.target.value)} placeholder="Kelas"/>
                                    {
                                        errors.kelas && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.kelas[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Jurusan</label>
                                    <input type="text" className="form-control" onChange={(e) => setJurusan(e.target.value)} placeholder="Jurusan"/>
                                    {
                                        errors.jurusan && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.jurusan[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Image</label>
                                    <input
                                        type="file"
                                        onChange={handleFileChange}
                                        className="form-control"
                                    />
                                    {errors.image && (
                                        <div className="alert alert-danger mt-2">
                                            {errors.image[0]}
                                        </div>
                                    )}
                                </div>

                                <button type="submit" className="btn btn-md btn-primary rounded-sm shadow border-0">Save</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
} 