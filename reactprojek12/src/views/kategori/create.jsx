//import useState
import { useState } from 'react';

//import useNavigate
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
//import API
import api from '../../api';

export default function KategoriCreate() {

    //define state
    const [nama, setNama] = useState('');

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
    const storeKategori = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('nama', nama);

        //send data with API
        await api.post('/api/kategoris', formData)
            .then(() => {
                notifySuccess('Tambah Kategori berhasil!');
                          navigate('/kategoris');
            })
            .catch(error => {
                notifyError('Gagal menambah kategori, coba lagi.');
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
                            <form onSubmit={storeKategori}>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Nama</label>
                                    <input type="text" className="form-control" onChange={(e) => setNama(e.target.value)} placeholder="Nama Kategori"/>
                                    {
                                        errors.nama && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.nama[0]}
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