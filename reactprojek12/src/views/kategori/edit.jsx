//import useState
import { useState, useEffect } from 'react';

//import useNavigate
import { useNavigate, useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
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
                notifySuccess('Edit kategori berhasil!');
                          //redirect to posts index
                navigate('/kategoris');
            })
            .catch(error => {
                notifyError('Gagal edit kategori, coba lagi.');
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
                            <form onSubmit={updateKategori}>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Nama</label>
                                    <input type="text" className="form-control" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama"/>
                                    {
                                        errors.nama && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.nama[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <button type="submit" className="btn btn-md btn-primary rounded-sm shadow border-0">Update</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    )
}