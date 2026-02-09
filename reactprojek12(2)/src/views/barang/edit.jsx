//import useState
import { useState, useEffect } from 'react';

//import useNavigate
import { useNavigate, useParams } from 'react-router-dom';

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

        //send data with API
        await api.post(`/api/barangs/${id}`, formData)
            .then(() => {
                
                //redirect to posts index
                navigate('/barangs');

            })
            .catch(error => {
                
                //set errors response to state "errors"
                setErrors(error.response.data);
            })
    }

    return (
        <div classNameName="container mt-5">
            <div classNameName="row">
                <div classNameName="col-md-12">
                    <div classNameName="card border-0 rounded shadow">
                        <div classNameName="card-body">
                            <form onSubmit={updateBarang}>
                            
                                <div classNameName="mb-3">
                                    <label classNameName="form-label fw-bold">Image</label>
                                    <input type="file" onChange={handleFileChange} classNameName="form-control"/>
                                    {
                                        errors.image && (
                                            <div classNameName="alert alert-danger mt-2">
                                                {errors.image[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div classNameName="mb-3">
                                    <label classNameName="form-label fw-bold">Nama Barang</label>
                                    <input type="text" classNameName="form-control" value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama Barang"/>
                                    {
                                        errors.nama && (
                                            <div classNameName="alert alert-danger mt-2">
                                                {errors.nama[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div classNameName="mb-3">
                                    <label classNameName="form-label fw-bold">Harga</label>
                                    <input type="text" classNameName="form-control" value={harga} onChange={(e) => setHarga(e.target.value)} placeholder="Harga Produk"/>
                                    {
                                        errors.harga && (
                                            <div classNameName="alert alert-danger mt-2">
                                                {errors.harga[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div classNameName="mb-3">
                                    <label classNameName="form-label fw-bold">Sumber</label>
                                    <textarea classNameName="form-control" value={sumber} onChange={(e) => setSumber(e.target.value)} rows="5" placeholder="Sumber Barang"></textarea>
                                    {
                                        errors.sumber && (
                                            <div classNameName="alert alert-danger mt-2">
                                                {errors.sumber[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div classNameName="mb-3">
                                    <label classNameName="form-label fw-bold">Dapat Pada Tangal</label>
                                    <input type="date" classNameName="form-control" value={dapat_pada_tanggal} onChange={(e) => setDapat(e.target.value)} placeholder="Tanggal Barang di dapat"/>
                                    {
                                        errors.dapat_pada_tanggal && (
                                            <div classNameName="alert alert-danger mt-2">
                                                {errors.dapat_pada_tanggal[0]}
                                            </div>
                                        )
                                    }
                                </div>
                                <div classNameName="mb-3">
                                    <label classNameName="form-label fw-bold">Kategori</label>
                                    <select classNameName="form-control" onChange={(e) => setKategori(e.target.value)} value={kategori_barang_id}>

                                        <option disabled value="">Pilih Kategori</option>
                                            {kategoris.map((kategori) => (
                                                    
                                                <option key={kategori.id} value={ kategori.id }>
                                                    {kategori.nama}
                                                    </option>
                                                ))}
                                    </select>
                                </div>

                                <button type="submit" classNameName="btn btn-md btn-primary rounded-sm shadow border-0">Update</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}