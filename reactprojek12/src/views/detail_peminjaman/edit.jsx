//import useState
import { useState, useEffect } from 'react';

//import useNavigate
import { useNavigate, useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
//import API
import api from '../../api';

export default function DetailPeminjamanEdit() {

    const [barang_id, setBarang_id] = useState('');
    const [barangs, setBarangs] = useState([]);
    const [peminjaman_id, setPeminjaman_id] = useState('');

    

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

    //useNavigate
    const navigate = useNavigate();

    //destruct ID
    const { id } = useParams();

    //method fetchDetailPost
    const fetchDetailPeminjaman = async () => {
        
        //fetch data
        await api.get(`/api/detailpeminjamans/${id}`)
            .then(response => {
                
                //assign to state
                setBarang_id(response.data.data.barang_id);
                setPeminjaman_id(response.data.data.peminjaman_id);
                // setUser(response.data.data.user);

            })
    }

    //hook useEffect
    useEffect(() => {
        
        //call method "fetchDetailPost"
        fetchDetailPeminjaman();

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
    const updateDetailPeminjaman = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('barang_id', barang_id);
        formData.append('peminjaman_id', peminjaman_id);
        formData.append('_method', 'PUT')

        try {
            await api.post(`/api/detailpeminjamans/${id}`, formData);
            
            notifySuccess('Edit barang berhasil!');      
            //redirect to posts index setelah 2 detik
            setTimeout(() => {
                navigate(-1);
            }, 2000);

        } catch (error) {
            notifyError('Edit barang gagal, coba lagi.');
            setErrors(error.response.data);
        }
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
                            <form onSubmit={updateDetailPeminjaman}>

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
                                    <input type="hidden" classNameName="form-control" disabled value={peminjaman_id} onChange={(e) => setPeminjaman_id(e.target.value)}/>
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