//import useState
import { useState, useEffect } from 'react';

//import useNavigate
import { useNavigate, useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
//import API
import api from '../../api';

export default function SiswaEdit() {

    //define state
    const [nama, setNama] = useState('');
    const [kelas, setKelas] = useState('');
    const [jurusan, setJurusan] = useState('');
    const [image, setImage] = useState('');

    //state validation
    const [errors, setErrors] = useState([]);

    //useNavigate
    const navigate = useNavigate();

    //method handle file change
    const handleFileChange = (e) => {
        setImage(e.target.files[0]);
    }

    //destruct ID
    const { id } = useParams();

    //method fetchDetailSiswa
    const fetchDetailSiswa = async () => {
        try {
            const response = await api.get(`/api/siswas/${id}`);
            setNama(response.data.data.nama);
            setKelas(response.data.data.kelas);
            setJurusan(response.data.data.jurusan);
        } catch (error) {
            console.error("Error fetching data:", error);
        }
    }

    //hook useEffect
    useEffect(() => {
        fetchDetailSiswa();
    }, [id]);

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
    const updateSiswa = async (e) => {
        e.preventDefault();

        //init FormData
        const formData = new FormData();

        //append data
        formData.append('nama', nama);
        formData.append('kelas', kelas);
        formData.append('jurusan', jurusan);
        formData.append('image', image);
        formData.append('_method', 'PUT')

        //send data with API
        try {
            await api.post(`/api/siswas/${id}`, formData);
            
            notifySuccess('Edit siswa sukses!');      
            //redirect to posts index setelah 2 detik
            setTimeout(() => {
                navigate('/siswas');
            }, 2000);

        } catch (error) {
            notifyError('Gagal edit siswa, coba lagi.');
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
                            <form onSubmit={updateSiswa}>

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

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Kelas</label>
                                    <input type="text" className="form-control" value={kelas} onChange={(e) => setKelas(e.target.value)} placeholder="Kelas"/>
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
                                    <input type="text" className="form-control" value={jurusan} onChange={(e) => setJurusan(e.target.value)} placeholder="Jurusan"/>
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
                                    <input type="file" onChange={handleFileChange} className="form-control"/>
                                    {
                                        errors.image && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.image[0]}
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
