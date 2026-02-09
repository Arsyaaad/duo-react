//import useState dan useEffect
import { useState, useEffect } from 'react';

//import api
import api from '../../api';
import PrintIcon from '@mui/icons-material/Print';
//import Link
import { Link } from 'react-router-dom';

export default function PeminjamanIndex() {

    //ini state
    const [detailpeminjamans, setDetailPeminjamans] = useState([]);

    const [peminjamans, setPeminjamans] = useState([]);

    const fetchDataDetailPeminjamans = async () => {
        const response = await fetch('http://127.0.0.1:8000/api/detailpeminjamans');
        const result = await response.json();

        if (result.success) {
            setDetailPeminjamans(result.data);
        }
    }

    const fetchDataPeminjamans = async () => {
        const response = await fetch('http://127.0.0.1:8000/api/peminjamans');
        const result = await response.json();

        if (result.success) {
            setPeminjamans(result.data);
        }
    }
 
    //run hook useEffect
    useEffect(() => {
        
        //call method "fetchDataPosts"
        fetchDataPeminjamans();
        fetchDataDetailPeminjamans();

    }, []);

    //method deletePost
    const deletePeminjaman = async (id) => {
        
        //delete with api
        await api.delete(`/api/peminjamans/${id}`)
            .then(() => {
                
                //call method "fetchDataPosts"
                fetchDataPeminjamans();

            })
    }
    const handleDownload = (type) => {
        // Tentukan URL hanya untuk tipe 'peminjaman'
        const url = type === 'peminjaman' ? 'http://127.0.0.1:8000/api/rekap/peminjaman' : '';
    
        // Jika URL tidak valid, hentikan eksekusi
        if (!url) {
            console.error('URL tidak valid');
            return;
        }
    
        fetch(url, {
            method: 'GET',
            headers: {
                Accept: 'application/pdf',
            },
        })
            .then((response) => {
                if (response.ok) {
                    return response.blob();
                }
                throw new Error('Gagal mengunduh PDF');
            })
            .then((blob) => {
                const downloadUrl = window.URL.createObjectURL(blob);
                const link = document.createElement('a');
                link.href = downloadUrl;
                link.download = 'rekap_peminjaman.pdf'; // Nama file tetap sama
                link.click();
            })
            .catch((error) => console.error(error));
    };
    
    return (
        <div classNameName="container mt-5 mb-5">
            <div classNameName="row">
                <div classNameName="col-md-12">
                    <Link to="/peminjamans/create" classNameName="btn btn-md btn-success rounded shadow border-0 mb-3">ADD NEW PEMINJAMAN</Link>
                    <button classNameName='btn btn-info rounded shadow border-0 mb-3' onClick={() => handleDownload('peminjaman')}>Cetak<PrintIcon/></button>
                    <div classNameName="card border-0 rounded shadow">
                        <div classNameName="card-body">
                        <button onClick={() => window.history.back()} classNameName="btn btn-secondary">B</button>                                    
                            <table classNameName="table table-bordered">
                                <thead classNameName="bg-dark text-white">
                                <tr>
                                        <th scope="col">Siswa</th>
                                        <th scope="col">Petugas</th>
                                        <th scope="col">Tanggal Peminjaman</th>
                                        <th scope="col">Detail Peminjaman</th>
                                        <th scope="col" style={{ 'width': '15%' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                {
                                        peminjamans.length > 0
                                            ?   peminjamans.map((peminjaman, index) => (
                                                    <tr key={ index }>
                                                        <td>{ peminjaman.siswa.nama }</td>
                                                        <td>{ peminjaman.user.name }</td>
                                                        <td>{ peminjaman.tanggal_peminjaman }</td>
                                                        <td classNameName="text-center">
                                                        <Link to={`/detailpeminjamans/${peminjaman.id}`} classNameName="btn btn-sm btn-primary rounded-sm shadow border-0 me-2">Detail</Link>
                                                        </td>
                                                        <td classNameName="text-center">
                                                            <Link to={`/peminjamans/edit/${peminjaman.id}`} classNameName="btn btn-sm btn-primary rounded-sm shadow border-0 me-2">EDIT</Link>
                                                            <button onClick={() => deletePeminjaman(peminjaman.id)} classNameName="btn btn-sm btn-danger rounded-sm shadow border-0">DELETE</button>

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
