//import useState dan useEffect
import { useState, useEffect } from 'react';

//import api
import api from '../../api';

//import Link
import { Link } from 'react-router-dom';

export default function KategoriIndex() {

    //ini state
    const [kategoris, setKategoris] = useState([]);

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

    

    //run hook useEffect
    useEffect(() => {
        
        //call method "fetchDataPosts"
        fetchDataKategoris();

    }, []);

    //method deletePost
    const deleteKategori = async (id) => {
        
        //delete with api
        await api.delete(`/api/kategoris/${id}`)
            .then(() => {
                
                //call method "fetchDataPosts"
                fetchDataKategoris();

            })
    }

    return (
        <div classNameName="container mt-5 mb-5">
            <div classNameName="row">
                <div classNameName="col-md-12">
                    <Link to="/kategoris/create" classNameName="btn btn-md btn-success rounded shadow border-0 mb-3">ADD NEW KATEGORI</Link>
                    <div classNameName="card border-0 rounded shadow">
                        <div classNameName="card-body">
                        <button onClick={() => window.history.back()} classNameName="btn btn-secondary">B</button>                                    
                            <table classNameName="table table-bordered">
                                <thead classNameName="bg-dark text-white">
                                <tr>
                                        <th scope="col">Nama</th>
                                        <th scope="col" style={{ 'width': '15%' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        kategoris.length > 0
                                            ?   kategoris.map((kategori, index) => (
                                                    <tr key={ index }>
                                                        <td>{ kategori.nama }</td>
                                                        <td classNameName="text-center">
                                                            <Link to={`/kategoris/edit/${kategori.id}`} classNameName="btn btn-sm btn-primary rounded-sm shadow border-0 me-2">EDIT</Link>
                                                            <button onClick={() => deleteKategori(kategori.id)} classNameName="btn btn-sm btn-danger rounded-sm shadow border-0">DELETE</button>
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
