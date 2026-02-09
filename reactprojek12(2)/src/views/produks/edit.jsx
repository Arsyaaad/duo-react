//import useState
import { useState, useEffect } from 'react';

//import useNavigate
import { useNavigate, useParams } from 'react-router-dom';

//import API
import api from '../../api';

export default function ProdukEdit() {

    //define state
    const [nama_produk, setNama] = useState('');
    const [deskripsi, setDeskripsi] = useState('');
    const [harga, setHarga] = useState('');
    const [stok, setStok] = useState('');
    const [image, setImage] = useState('');
    
    //state validation
    const [errors, setErrors] = useState([]);

    //useNavigate
    const navigate = useNavigate();

    //destruct ID
    const { id } = useParams();

    //method fetchDetailPost
    const fetchDetailProduk = async () => {
        
        //fetch data
        await api.get(`/api/produks/${id}`)
            .then(response => {
                
                //assign to state
                setNama(response.data.data.nama_produk);
                setDeskripsi(response.data.data.deskripsi);
                setHarga(response.data.data.harga);
                setStok(response.data.data.stok);
            })
    }

    //hook useEffect
    useEffect(() => {
        
        //call method "fetchDetailPost"
        fetchDetailProduk();

    }, []);

    //method handle file change
    const handleFileChange = (e) => {
        setImage(e.target.files[0]);
    }

    //method update post
    const updateProduk = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('nama_produk', nama_produk);
        formData.append('deskripsi', deskripsi);
        formData.append('harga', harga);
        formData.append('stok', stok);
        formData.append('image', image);
        formData.append('_method', 'PUT')

        //send data with API
        await api.post(`/api/produks/${id}`, formData)
            .then(() => {
                
                //redirect to posts index
                navigate('/produks');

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
                            <form onSubmit={updateProduk}>
                            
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
                                    <label classNameName="form-label fw-bold">Nama Produk</label>
                                    <input type="text" classNameName="form-control" value={nama_produk} onChange={(e) => setNama(e.target.value)} placeholder="Nama Produk"/>
                                    {
                                        errors.nama_produk && (
                                            <div classNameName="alert alert-danger mt-2">
                                                {errors.nama_produk[0]}
                                            </div>
                                        )
                                    }
                                </div>

                                <div classNameName="mb-3">
                                    <label classNameName="form-label fw-bold">Deskripsi</label>
                                    <textarea classNameName="form-control" value={deskripsi} onChange={(e) => setDeskripsi(e.target.value)} rows="5" placeholder="Deskripsi Produk"></textarea>
                                    {
                                        errors.deskripsi && (
                                            <div classNameName="alert alert-danger mt-2">
                                                {errors.deskripsi[0]}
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
                                    <label classNameName="form-label fw-bold">Stok</label>
                                    <input type="text" classNameName="form-control" value={stok} onChange={(e) => setStok(e.target.value)} placeholder="Stok Produk"/>
                                    {
                                        errors.stok && (
                                            <div classNameName="alert alert-danger mt-2">
                                                {errors.stok[0]}
                                            </div>
                                        )
                                    }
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