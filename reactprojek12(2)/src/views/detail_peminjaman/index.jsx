//import useState dan useEffect
import { useState, useEffect } from 'react';

//import api
import { useParams } from 'react-router-dom';

import api from '../../api';

//import Link
import { Link } from 'react-router-dom';

export default function DetailPeminjamanIndex() {

    //ini state
    const [detail_peminjamans, setDetailPeminjamans] = useState([]);

    const { id } = useParams();

    const fetchDataDetailPeminjamans = async () => {
        const response = await fetch(`http://127.0.0.1:8000/api/detail/${id}`);
        const result = await response.json();

        if (result.success) {
            setDetailPeminjamans(result.data);
        }
    }
 

    //run hook useEffect
    useEffect(() => {
        
        //call method "fetchDataPosts"
        fetchDataDetailPeminjamans();

    }, []);

    //method deletePost
    const deleteDetailPeminjaman = async (id) => {
        
        //delete with api
        await api.delete(`/api/detailpeminjamans/${id}`)
            .then(() => {
                
                //call method "fetchDataPosts"
                fetchDataDetailPeminjamans();

            })
    }

    return (
        <div classNameName="container mt-5 mb-5">
            <div classNameName="row">
                <div classNameName="col-md-12">
                    <Link to="/detailpeminjamans/create" classNameName="btn btn-md btn-success rounded shadow border-0 mb-3">ADD NEW PEMINJAMAN</Link>
                    <div classNameName="card border-0 rounded shadow">
                        <div classNameName="card-body">
                        <button onClick={() => window.history.back()} classNameName="btn btn-secondary">B</button>                                    
                            <table classNameName="table table-bordered">
                                <thead classNameName="bg-dark text-white">
                                <tr>
                                        <th scope="col">Barang</th>
                                        <th scope="col">Gambar</th>
                                        <th scope="col" style={{ 'width': '15%' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                {
                                        detail_peminjamans.length > 0
                                            ?   detail_peminjamans.map((detail_peminjaman, index) => (
                                                    <tr key={ index }>
                                                        <td>{ detail_peminjaman.barang.nama }</td>
                                                        <td classNameName='text-center'>
                                                            <img src={detail_peminjaman.barang.image} alt={detail_peminjaman.barang.nama} width="200" classNameName='rounded' />
                                                        </td>
                                                        <td classNameName="text-center">
                                                            <Link to={`/detailpeminjamans/edit/${detail_peminjaman.peminjaman_id}`} classNameName="btn btn-sm btn-primary rounded-sm shadow border-0 me-2">EDIT</Link>
                                                            <Link to={`/detailpeminjamans/create/${detail_peminjaman.id}`} classNameName="btn btn-sm btn-primary rounded-sm shadow border-0 me-2">Create</Link>
                                                            <button onClick={() => deleteDetailPeminjaman(detail_peminjaman.id)} classNameName="btn btn-sm btn-danger rounded-sm shadow border-0">DELETE</button>
                                                        </td>
                                                    </tr>
                                                ))

                                            :   <tr>
                                                    <td colSpan="4" classNameName="text-center">
                                                        <div classNameName="alert alert-danger mb-0">
                                                            Data Belum Tersedia!
                                                        </div>
                                                    </td>
                                                </tr>
                                    }
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
    )
    
}
