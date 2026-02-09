//import useState
import { useState } from 'react';

//import useNavigate
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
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
                
                //set pesan sukses setelah data berhasil disimpan
                notifySuccess('Tambah siswa sukses!');          
                //redirect to posts index setelah 2 detik
                setTimeout(() => {
                    navigate('/siswas');
                }, 2000);
            })
            .catch(error => {
                notifyError('Gagal tambah siswa, coba lagi.');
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
        </>
    )
}
