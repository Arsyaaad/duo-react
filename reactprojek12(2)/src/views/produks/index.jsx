//import useState dan useEffect
import { useState, useEffect } from 'react';

//import api
import api from '../../api';

//import Link
import { Link } from 'react-router-dom';

export default function ProdukIndex() {

    //ini state
    const [produks, setProduks] = useState([]);

    //define method
    const fetchDataProduks = async () => {

        //fetch data from API with Axios
        await api.get('/api/produks')
            .then(response => {
                
                //assign response data to state "produks"
                setProduks(response.data.data.data);
            })
        
    }

    //run hook useEffect
    useEffect(() => {
        
        //call method "fetchDataproduks"
        fetchDataProduks();

    }, []);

    //method deleteproduk
    const deleteProduk = async (id) => {
        
        //delete with api
        await api.delete(`/api/produks/${id}`)
            .then(() => {
                
                //call method "fetchDataproduks"
                fetchDataProduks();

            })
    }

    return (
        <div classNameName="container mt-5 mb-5">
            <div classNameName="row">
                <div classNameName="col-md-12">
                    <Link to="/produks/create" classNameName="btn btn-md btn-success rounded shadow border-0 mb-3">TAMBAH PRODUK BARU</Link>
                    <div classNameName="card border-0 rounded shadow">
                        <div classNameName="card-body">
                        <button onClick={() => window.history.back()} classNameName="btn btn-secondary">B</button>                                    
                            <table classNameName="table table-bordered">
                                <thead classNameName="bg-dark text-white">
                                <tr>
                                        <th scope="col">Image</th>
                                        <th scope="col">Nama Produk</th>
                                        <th scope="col">Deskripsi</th>
                                        <th scope="col">Harga</th>
                                        <th scope="col">Stok</th>
                                        <th scope="col" style={{ 'width': '15%' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        produks.length > 0
                                            ?   produks.map((produk, index) => (
                                                    <tr key={ index }>
                                                        <td classNameName='text-center'>
                                                            <img src={produk.image} alt={produk.nama_produk} width="200" classNameName='rounded' />
                                                        </td>
                                                        <td>{ produk.nama_produk }</td>
                                                        <td>{ produk.deskripsi }</td>
                                                        <td>Rp. { produk.harga }</td>
                                                        <td>{ produk.stok }</td>
                                                        <td classNameName="text-center">
                                                            <Link to={`/produks/edit/${produk.id}`} classNameName="btn btn-sm btn-primary rounded-sm shadow border-0 me-2">EDIT</Link>
                                                            <button onClick={() => deleteProduk(produk.id)} classNameName="btn btn-sm btn-danger rounded-sm shadow border-0">DELETE</button>
                                                            <Link to={`/produks/detail/${produk.id}`} classNameName="btn btn-sm btn-dark rounded-sm shadow border-0 me-2">DETAIL</Link>

                                                        </td>
                                                    </tr>
                                                ))

                                            :   <tr>
                                                    <td colSpan="6" classNameName="text-center">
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
