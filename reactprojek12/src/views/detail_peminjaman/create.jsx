//import useState
import { useState, useEffect } from 'react';

//import useNavigate dan useParams
import { useNavigate, useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
//import API
import api from '../../api';

export default function DetailPeminjamanCreate() {

    //define state
    const [barang_id, setBarang_id] = useState('');
    const [peminjaman_id, setPeminjaman_id] = useState('');

    const [barangs, setBarangs] = useState([]);

    //ambil id dari parameter URL
    const { id } = useParams();

    //define method
    const fetchDataBarangs = async () => {
        const response = await fetch('http://127.0.0.1:8000/api/barangs');
        const result = await response.json();

        if (result.success) {
            setBarangs(result.data);
        }
    }
    
    const fetchDataPeminjamans = async () => {
        const response = await fetch(`http://127.0.0.1:8000/api/peminjamans/${id}`);
        const result = await response.json();

        if (result.success) {
            setPeminjaman_id(result.data.id);
        }
    }
 
    //run hook useEffect
    useEffect(() => {
        fetchDataBarangs();
        fetchDataPeminjamans();
    }, []);


    //state validation 
    const [errors, setErrors] = useState([]);

    //state untuk pesan sukses
    const [successMessage, setSuccessMessage] = useState('');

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
    const storePeminjaman = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('barang_id', barang_id);
        formData.append('peminjaman_id', peminjaman_id); // gunakan id dari URL sebagai peminjaman_id

        //send data with API
        await api.post('/api/detailpeminjamans', formData)
            .then(() => {
               //set pesan sukses setelah data berhasil disimpan
               notifySuccess('Tambah barang berhasil!');         
               //redirect to posts index setelah 2 detik
               setTimeout(() => {
                   navigate(`/detailpeminjamans/${id}`);
               }, 2000);
           })
            .catch(error => {
                notifyError('Tambah barang gagal, coba lagi.');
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
                            <form onSubmit={storePeminjaman}>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Barang</label>
                                    <select className="form-control" onChange={(e) => setBarang_id(e.target.value)} value={barang_id}>
                                        <option disabled value="">Pilih Barang</option>
                                        {barangs.map((barang) => (
                                            <option key={barang.id} value={barang.id}>
                                                {barang.nama}
                                            </option>
                                        ))}
                                    </select>
                                    {
                                        errors.barang_id && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.barang_id[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div classNameName="mb-3">
                                    <input type="hidden" classNameName="form-control" disabled value={peminjaman_id} onChange={(e) => setPeminjaman_id(e.target.value)}placeholder="Nama Produk"/>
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
