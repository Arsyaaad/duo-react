// Import useState dan useEffect
import { useState, useEffect } from 'react';
// Import useNavigate
import { useNavigate } from 'react-router-dom';
// Import API
import api from '../../api';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
export default function BarangCreate() {
    // Define state
    const [nama, setNama] = useState('');
    const [harga, setHarga] = useState('');
    const [sumber, setSumber] = useState('');
    const [dapat_pada_tanggal, setDapat] = useState('');
    const [kategori_barang_id, setKategori] = useState('');
    const [image, setImage] = useState('');
    const [kategoris, setKategoris] = useState([]);
    
    // State validation
    const [errors, setErrors] = useState([]);

    // useNavigate
    const navigate = useNavigate();

    //define method
    const fetchDataKategoris = async () => {

        //fetch data from API with Axios
        await api.get('/api/kategoris')
            .then(response => {
                
                //assign response data to state "produks"
                setKategoris(response.data.data.data);
            })
        
    }

    //run hook useEffect
    useEffect(() => {
        
        //call method "fetchDataproduks"
        fetchDataKategoris();

    }, []);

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

    // Method store post
    const storeBarang = async (e) => {
        e.preventDefault();


        // Init FormData
        const formData = new FormData();

        // Append data
        formData.append('nama', nama);
        formData.append('harga', harga);
        formData.append('sumber', sumber);
        formData.append('dapat_pada_tanggal', dapat_pada_tanggal);
        formData.append('kategori_barang_id', kategori_barang_id );
        formData.append('image', image);

        // Send data with API
        await api.post('/api/barangs', formData)
            .then(() => {
               //set pesan sukses setelah data berhasil disimpan
               notifySuccess('Tambah Barang Berhasil!');
         
               //redirect to posts index setelah 2 detik
               setTimeout(() => {
                   navigate('/barangs');
               }, 2000);
           })
            .catch(error => {
                notifyError('Gagal tambah barang, coba lagi');
                // Set errors response to state "errors"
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
                            <form onSubmit={storeBarang}>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Nama</label>
                                    <input type="text" className="form-control" onChange={(e) => setNama(e.target.value)} placeholder="Nama Barang"/>
                                    {errors.nama && (
                                        <div className="alert alert-danger mt-2">
                                            {errors.nama[0]}
                                        </div>
                                    )}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Harga</label>
                                    <input type="number" className="form-control" onChange={(e) => setHarga(e.target.value)} placeholder="Harga Barang"/>
                                    {errors.harga && (
                                        <div className="alert alert-danger mt-2">
                                            {errors.harga[0]}
                                        </div>
                                    )}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Sumber</label>
                                    <input
                                        className="form-control"
                                        onChange={(e) => setSumber(e.target.value)}
                                        rows="5"
                                        placeholder="Sumber Barang"
                                    />
                                    {errors.sumber && (
                                        <div className="alert alert-danger mt-2">
                                            {errors.sumber[0]}
                                        </div>
                                    )}
                                </div>

                                <div className="mb-3">
                                    <label className="form-label fw-bold">Dapat Pada Tanggal</label>
                                    <input
                                        type="date"
                                        className="form-control"
                                        onChange={(e) => setDapat(e.target.value)}
                                        placeholder="Tanggal Dapat"
                                    />
                                    {errors.dapat_pada_tanggal && (
                                        <div className="alert alert-danger mt-2">
                                            {errors.dapat_pada_tanggal[0]}
                                        </div>
                                    )}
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

                                 

                                <button type="submit" className="btn btn-md btn-primary rounded-sm shadow border-0">
                                    Save
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </>
    );
}
