//import useState
import { useState, useEffect } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
//import useNavigate
import { useNavigate } from 'react-router-dom';
//import API
import api from '../../api';
import axios from 'axios';

export default function PeminjamanCreate() {

    //define state
    const [siswa_id, setSiswa_id] = useState('');
    const [tanggal_peminjaman, setTanggal] = useState('');
    const [barang_id, setBarang_id] = useState('');

    const [barangs, setBarangs] = useState([]);
    const [siswas, setSiswas] = useState([]);

    const [user, setUser] = useState('');
    const token = localStorage.getItem("token");
    //state validation 
    const [errors, setErrors] = useState([]);

    //useNavigate
    const navigate = useNavigate();

    const fetchDataBarangs = async () => {
        const response = await fetch('http://127.0.0.1:8000/api/barangs');
        const result = await response.json();

        if (result.success) {
            setBarangs(result.data);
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

     //run hook useEffect
     useEffect(() => {
        fetchDataSiswas();
        fetchDataUser();
        fetchDataBarangs();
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

    //method store post
    const storePeminjaman = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('siswa_id', siswa_id);
        formData.append('user_id', user.id);
        // formData.append('barang_id', barang_id);
        formData.append('tanggal_peminjaman', tanggal_peminjaman);

        //send data with API
        await api.post('/api/peminjamans', formData)
            .then(() => {
               //set pesan sukses setelah data berhasil disimpan
               notifySuccess('Tambah peminjaman berhasil!');         
                //redirect to posts index setelah 2 detik
                setTimeout(() => {
                    navigate('/peminjamans');
                }, 2000);
            })
            .catch(error => {
                notifyError('Gagal tambah barang, coba lagi.');
                //set errors response to state "errors"
                setErrors(error.response.data);
            })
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
                            <form onSubmit={storePeminjaman}>

                                <div className="mb-3">
                                <label className="form-label fw-bold">Nama Siswa</label>
                                    <input type="text" className="form-control" placeholder="Cari nama siswa..."value={siswa_nama} onChange={handleSearch}/>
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

                            {/* <div className="mb-3">
                                    <label className="form-label fw-bold">Barang Yang Dipinjam</label>
                                    <select className="form-control" onChange={(e) => setBarang_id(e.target.value)} value={barang_id}>

                                        <option disabled value="">Pilih Barang</option>
                                            {barangs.map((barang) => (
                                                    
                                                <option key={barang.id} value={ barang.id }>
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
                                </div> */}


                                <div className="mb-3">
                                    <label className="form-label fw-bold">Tanggal Peminjaman</label>
                                    <input type="date" className="form-control" onChange={(e) => setTanggal(e.target.value)}/>
                                    {
                                        errors.tanggal_peminjaman && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.tanggal_peminjaman[0]}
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