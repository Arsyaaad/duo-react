//import useState
import { useState } from 'react';

//import useNavigate
import { useNavigate } from 'react-router-dom';

//import API
import api from '../../api';

export default function ProdukCreate() {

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

    //method handle file change
    const handleFileChange = (e) => {
        setImage(e.target.files[0]);
    }

    //method store post
    const storeProduk = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('nama_produk', nama_produk);
        formData.append('deskripsi', deskripsi);
        formData.append('harga', harga);
        formData.append('stok', stok);
        formData.append('image', image);
        
        //send data with API
        await api.post('/api/produks', formData)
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
                            <form onSubmit={storeProduk}>

                            <div classNameName="mb-3">
                                    <label classNameName="form-label fw-bold">Nama Produk</label>
                                    <input type="text" classNameName="form-control" onChange={(e) => setNama(e.target.value)} placeholder="Nama Produk"/>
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
                                    <textarea classNameName="form-control" onChange={(e) => setDeskripsi(e.target.value)} rows="5" placeholder="Deskripsi Produk"></textarea>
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
                                    <input type="text" classNameName="form-control" onChange={(e) => setHarga(e.target.value)} placeholder="Harga Produk"/>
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
                                    <input type="text" classNameName="form-control" onChange={(e) => setStok(e.target.value)} placeholder="Stok Produk"/>
                                    {
                                        errors.stok && (
                                            <div classNameName="alert alert-danger mt-2">
                                                {errors.stok[0]}
                                            </div>
                                        )
                                    }
                                </div>
                            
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

                                <button type="submit" classNameName="btn btn-md btn-primary rounded-sm shadow border-0">Save</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
} 