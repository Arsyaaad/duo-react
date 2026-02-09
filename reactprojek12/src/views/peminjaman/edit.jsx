//import useState
import { useState, useEffect } from 'react';

//import useNavigate
import { useNavigate, useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
//import API
import api from '../../api';
import axios from 'axios';

export default function PeminjamanEdit() {

    //define state
    const [barang_id, setBarang_id] = useState('');
    const [siswa_id, setSiswa_id] = useState('');
    const [user, setUser] = useState('');
    const [tanggal_peminjaman, setTanggal] = useState('');
    const [siswas, setSiswas] = useState([]);
    const token = localStorage.getItem("token");
    
    //state validation
    const [errors, setErrors] = useState([]);

    //useNavigate
    const navigate = useNavigate();

    //destruct ID
    const { id } = useParams();
//define method
const fetchDataBarangs = async () => {
    const response = await fetch(`http://127.0.0.1:8000/api/barangs/${id}`);
    const result = await response.json();

    if (result.success) {
        setBarang_id(result.data.id);
    }
}
const fetchDataSiswas = async () => {

    //fetch data from API with Axios
    await api.get('/api/siswas')
        .then(response => {
            
            //assign response data to state "produks"
            setSiswas(response.data.data.data);
        })   
}

//function "fetchData"
const fetchDataUser = async () => {

    //set axios header dengan type Authorization + Bearer token
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    //fetch user from Rest API
    await axios.get('http://localhost:8000/api/user')
    .then((response) => {

        //set response user to state
        setUser(response.data);
    })
}

//hook useEffect
useEffect(() => {

    //call function "fetchData"
    fetchDataUser();
    fetchDataBarangs();
    fetchDataSiswas();

}, []);
    //method fetchDetailPost
    const fetchDetailPeminjaman = async () => {
        
        //fetch data
        await api.get(`/api/peminjamans/${id}`)
            .then(response => {
                
                //assign to state
                setBarang_id(response.data.data.barang_id);
                setTanggal(response.data.data.tanggal_peminjaman);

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
    const updatePeminjaman = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('siswa_id', siswa_id);
        formData.append('user_id', user.id);
        formData.append('barang_id', barang_id);
        formData.append('tanggal_peminjaman', tanggal_peminjaman);
        formData.append('_method', 'PUT')

        try {
            await api.post(`/api/peminjamans/${id}`, formData);
            
            notifySuccess('Edit peminjaman berhasil!');
            //redirect to posts index setelah 2 detik
            setTimeout(() => {
                navigate('/peminjamans');
            }, 2000);

        } catch (error) {
            notifyError('Gagal edit peminjaman, coba lagi.');
            setErrors(error.response.data);
        }
    }
    const [filteredSiswas, setFilteredSiswas] = useState([]);
    const [siswa_nama, setSiswaNama] = useState('');


    const handleSearch = (e) => {
        const searchTerm = e.target.value.toLowerCase();
        setFilteredSiswas(siswas.filter(siswa => siswa.nama.toLowerCase().includes(searchTerm)));
        setSiswaNama(e.target.value);
    };


    const handleSelectSiswa = (siswa) => {
        setSiswa_id(siswa.id);
        setSiswaNama(siswa.nama);
        setFilteredSiswas([]);
    };

    return (
        <>
        <ToastContainer/>
        <div className="container mt-5">
            <button onClick={() => window.history.back()} className="btn btn-secondary">Kembali</button>                                    
            <div className="row">
                <div className="col-md-12">
                    <div className="card border-0 rounded shadow">
                        <div className="card-body">
                            <form onSubmit={updatePeminjaman}>

                            <div className="mb-3">
                                <label className="form-label fw-bold">Nama Siswa</label>
                                    <input type="text" className="form-control" placeholder="Cari nama siswa..." onChange={handleSearch} value={siswa_nama}/>
                                {errors.siswa_id && <div className="alert alert-danger mt-2">{errors.siswa_id[0]}</div>}
                                {filteredSiswas.length > 0 && (
                                    <ul className="list-group mt-2">
                                        {filteredSiswas.map((siswa) => (
                                        <li key={siswa.id} className="list-group-item" onClick={() => handleSelectSiswa(siswa)}style={{ cursor: 'pointer' }} >
                                            {siswa.nama}
                                        </li>
                                    ))}
                                    </ul>
                                )}
                                {
                                        errors.siswa_id && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.siswa_id[0]}
                                            </div>
                                        )
                                    }
                            </div>

                            <div className="mb-3">
                                    {/* <label className="form-label fw-bold">Barang Yang Dipinjam</label> */}
                                    <input type="hidden" className="form-control" value={barang_id} onChange={(e) => setBarang_id(e.target.value)} disabled/>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Tanggal Peminjaman</label>
                                    <input type="date" className="form-control" value={tanggal_peminjaman} onChange={(e) => setTanggal(e.target.value)} placeholder="Tanggal Barang di Pinjam"/>
                                    {
                                        errors.tanggal_peminjaman && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.tanggal_peminjaman[0]}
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