//import useState dan useEffect
import { useState, useEffect } from 'react';
//import api
import api from '../../api';
//import Link
import { Link } from 'react-router-dom';

export default function BarangIndex() {

    //ini state
    const [barangs, setBarangs] = useState([]);

    //define method
    const fetchDataBarangs = async () => {
        const response = await fetch('http://127.0.0.1:8000/api/barangs');
        const result = await response.json();

        if (result.success) {
            setBarangs(result.data);
        }
    }

    //method deleteproduk
    const deleteBarang = async (id) => {
        
        //delete with api
        await api.delete(`/api/barangs/${id}`)
            .then(() => {
                
                //call method "fetchDataBarangs"
                fetchDataBarangs();
            })
    }

//run hook useEffect
    useEffect(() => {
        
        //call method "fetchDat"
        fetchDataBarangs();

    }, []);

    const handleDownload = (type) => {
        // Tentukan URL hanya untuk tipe 'barang'
        const url = type === 'barang' ? 'http://127.0.0.1:8000/api/rekap/barang' : '';
    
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
                link.download = 'rekap_barang.pdf'; // Nama file tetap sama
                link.click();
            })
            .catch((error) => console.error(error));
    };

    return (
       
       <div className="container-fluid px-4">
                        <h1 className="mt-4">Tables</h1>
                        <ol className="breadcrumb mb-4">
                            <li className="breadcrumb-item"><a href="index.html">Dashboard</a></li>
                            <li className="breadcrumb-item active">Tables</li>
                        </ol>
                        
                        <div className="card mb-4">
                            <div className="card-header">
                                <i className="fas fa-table me-1"></i>
                                DataTable Example
                            </div>
                            <div className="card-body">
                                <table id="datatablesSimple">
                                    <thead>
                                        <tr>
                                            <th>Name</th>
                                            <th>Position</th>
                                            <th>Office</th>
                                            <th>Age</th>
                                            <th>Start date</th>
                                            <th>Salary</th>
                                        </tr>
                                    </thead>
                                    <tfoot>
                                        <tr>
                                            <th>Name</th>
                                            <th>Position</th>
                                            <th>Office</th>
                                            <th>Age</th>
                                            <th>Start date</th>
                                            <th>Salary</th>
                                        </tr>
                                    </tfoot>
                                    <tbody>
                                    <tr>
                                            <td>Michael Bruce</td>
                                            <td>Javascript Developer</td>
                                            <td>Singapore</td>
                                            <td>29</td>
                                            <td>2011/06/27</td>
                                            <td>$183,000</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>    )
    
}
