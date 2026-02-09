//import useState
import { useState, useEffect } from 'react';

//import useNavigate
import { useNavigate, useParams } from 'react-router-dom';

//import API
import api from '../../api';

export default function DetailPeminjamanEdit() {

    const [barang_id, setBarang_id] = useState('');
    const [barangs, setBarangs] = useState([]);

    //define method
    const fetchDataBarangs = async () => {
        const response = await fetch('http://127.0.0.1:8000/api/barangs');
        const result = await response.json();

        if (result.success) {
            setBarangs(result.data);
        }
    }
    
    //run hook useEffect
    useEffect(() => {
        fetchDataBarangs();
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
        await api.get(`/api/detail/${id}`)
            .then(response => {
                
                //assign to state
                setBarang_id(response.data.data.barang_id);
                // setUser(response.data.data.user);

            })
    }

    //hook useEffect
    useEffect(() => {
        
        //call method "fetchDetailPost"
        fetchDetailPeminjaman();

    }, []);

    //method update post
    const updateDetailPeminjaman = async (e) => {
        e.preventDefault();
        
        //init FormData
        const formData = new FormData();

        //append data
        formData.append('barang_id', barang_id);
        formData.append('peminjaman_id', id);
        formData.append('_method', 'PUT')

        //send data with API
        await api.post(`/api/detailpeminjamans/${id}`, formData)
            .then(() => {
                
                //redirect to posts index
                navigate(`/detailpeminjamans/${id}`);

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
                            <form onSubmit={updateDetailPeminjaman}>

                            <div classNameName="mb-3">
                                    <label classNameName="form-label fw-bold">Barang</label>
                                    <select classNameName="form-control" onChange={(e) => setBarang_id(e.target.value)} value={barang_id}>
                                        <option disabled value="">Pilih Barang</option>
                                        {barangs.map((barang) => (
                                            <option key={barang.id} value={barang.id}>
                                                {barang.nama}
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