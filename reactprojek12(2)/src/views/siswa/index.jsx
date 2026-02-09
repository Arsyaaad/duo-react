//import useState dan useEffect
import { useState, useEffect } from 'react';

//import api
import api from '../../api';

//import Link
import { Link } from 'react-router-dom';

export default function SiswaIndex() {

    //ini state
    const [siswas, setSiswas] = useState([]);

    //define method
    const fetchDataSiswas = async () => {
        //fetch data from API with Axios
        await api.get('/api/siswas')
            .then(response => {

                //assign response data to state "produks"
                setSiswas(response.data.data.data);
            })
        
    }

    //run hook useEffect
    useEffect(() => {
        
        //call method "fetchDataproduks"
        fetchDataSiswas();

    }, []);

    //method deletePost
    const deleteSiswa = async (id) => {
        
        //delete with api
        await api.delete(`/api/siswas/${id}`)
            .then(() => {
                
                //call method "fetchDataPosts"
                fetchDataSiswas();

            })
    }

    return (
        <div className="container mt-5 mb-5">
            <div className="row">
                <div className="col-md-12">
                    <Link to="/siswas/create" className="btn btn-md btn-success rounded shadow border-0 mb-3">ADD NEW SISWA</Link>
                    <div className="card border-0 rounded shadow">
                        <div className="card-body">
                        <button onClick={() => window.history.back()} className="btn btn-secondary">B</button>                                    
                            <table className="table table-bordered">
                                <thead className="bg-dark text-white">
                                <tr>
                                      <th scope="col">Gambar</th>
                                        <th scope="col">Nama</th>
                                        <th scope="col">Kelas</th>
                                        <th scope="col">Jurusan</th>
                                        <th scope="col" style={{ 'width': '15%' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        siswas.length > 0
                                            ?   siswas.map((siswa, index) => (
                                                    <tr key={ index }>
                                                         <td className='text-center'>
                                                            <img src={siswa.image} alt={siswa.nama} width="200" className='rounded' />
                                                        </td>
                                                        <td>{ siswa.nama }</td>
                                                        <td>{ siswa.kelas }</td>
                                                        <td>{ siswa.jurusan }</td>
                                                        <td className="text-center">
                                                            <Link to={`/siswas/edit/${siswa.id}`} className="btn btn-sm btn-primary rounded-sm shadow border-0 me-2">EDIT</Link>
                                                            <button onClick={() => deleteSiswa(siswa.id)} className="btn btn-sm btn-danger rounded-sm shadow border-0">DELETE</button>
                                                        </td>
                                                    </tr>
                                                ))

                                            :   <tr>
                                                    <td colSpan="4" className="text-center">
                                                        <div className="alert alert-danger mb-0">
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
