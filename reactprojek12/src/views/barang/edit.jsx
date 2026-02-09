//import useState
import { useState, useEffect } from 'react';

//import useNavigate
import { useNavigate, useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
//import API
import api from '../../api';

export default function BarangEdit() {

    //define state
    const [nama, setNama] = useState('');
    const [harga, setHarga] = useState('');
    const [sumber, setSumber] = useState('');
    const [dapat_pada_tanggal, setDapat] = useState('');
    const [kategori_barang_id, setKategori] = useState('');
    const [image, setImage] = useState('');
    const [kategoris, setKategoris] = useState([]);

    //state validation
    const [errors, setErrors] = useState([]);

    //useNavigate
    const navigate = useNavigate();

    const fetchDataKategoris = async () => {

        //fetch data from API with Axios
        await api.get('/api/kategoris')
            .then(response => {
                
                //assign response data to state "produks"
                setKategoris(response.data.data.data);
            })
        
    }

    //destruct ID
    const { id } = useParams();

    //method fetchDetailPost
    const fetchDetailBarang = async () => {
        
        //fetch data
        await api.get(`/api/barangs/${id}`)
            .then(response => {
                
                //assign to state
                setNama(response.data.data.nama);
                setHarga(response.data.data.harga);
                setSumber(response.data.data.sumber);
                setDapat(response.data.data.dapat_pada_tanggal);
                setKategori(response.data.data.kategori_barang_id);

            })
    }

    //hook useEffect
    useEffect(() => {
        
        //call method "fetchDetailPost"
        fetchDetailBarang();
        fetchDataKategoris();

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

    //method handle file change
    const handleFileChange = (e) => {
        setImage(e.target.files[0]);
    }

    //method update post
    const updateBarang = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('nama', nama);
        formData.append('harga', harga);
        formData.append('sumber', sumber);
        formData.append('dapat_pada_tanggal', dapat_pada_tanggal);
        formData.append('kategori_barang_id', kategori_barang_id);
        formData.append('image', image);
        formData.append('_method', 'PUT')

         try {
            await api.post(`/api/barangs/${id}`, formData);
            notifySuccess('Edit barang berhasil!');     
            //redirect to posts index setelah 2 detik
            setTimeout(() => {
                navigate('/barangs');
            }, 2000);
        } catch (error) {
            notifyError('Edit gagal, coba lagi.');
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
                            <form onSubmit={updateBarang}>
                            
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

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Nama Barang</label>
                                    <input type="text" className="form-control" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama Barang"/>
                                    {
                                        errors.nama && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.nama[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Harga</label>
                                    <input type="text" className="form-control" value={harga} onChange={(e) => setHarga(e.target.value)} placeholder="Harga Produk"/>
                                    {
                                        errors.harga && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.harga[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Sumber</label>
                                    <input className="form-control" value={sumber} onChange={(e) => setSumber(e.target.value)} rows="5" placeholder="Sumber Barang"/>
                                    {
                                        errors.sumber && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.sumber[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Dapat Pada Tangal</label>
                                    <input type="date" className="form-control" value={dapat_pada_tanggal} onChange={(e) => setDapat(e.target.value)} placeholder="Tanggal Barang di dapat"/>
                                    {
                                        errors.dapat_pada_tanggal && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.dapat_pada_tanggal[0]}
                                            </div>
                                        )
                                    }
                                </div>
                                <div className="mb-3">
                                    <label className="form-label fw-bold">Kategori</label>
                                    <select className="form-control" onChange={(e) => setKategori(e.target.value)} value={kategori_barang_id}>

                                        <option disabled value="">Pilih Kategori</option>
                                            {kategoris.map((kategori) => (
                                                    
                                                <option key={kategori.id} value={ kategori.id }>
                                                    {kategori.nama}
                                                    </option>
                                                ))}
                                    </select>
                                    {
                                        errors.kategori_barang_id && (
                                            <div className="alert alert-danger mt-2">
                                                {errors.kategori_barang_id[0]}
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