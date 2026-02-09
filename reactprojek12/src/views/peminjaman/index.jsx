//import useState dan useEffect
import { useState, useEffect } from 'react';

//import api
import Swal from 'sweetalert2';  // Import SweetAlert2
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

    // Fungsi untuk menghapus siswa
    const deletePeminjaman = async (id) => {
        // Menampilkan SweetAlert2 konfirmasi
        const result = await Swal.fire({
            title: 'Apakah Kamu Yakin?',
            text: 'Ingin menghapus data ini!',
            icon: 'warning',
            showCancelButton: true,
            cancelButtonText: 'TIDAK',
            confirmButtonText: 'YA, HAPUS!',
        });

        if (result.isConfirmed) {
            // Mengirim permintaan DELETE ke API
            await api.delete(`/api/peminjamans/${id}`)
                .then(() => {
                    // Menampilkan pesan sukses
                    Swal.fire({
                        type: 'success',
                        icon: 'success',
                        title: 'Data Berhasil Dihapus!',
                        showConfirmButton: false,
                        timer: 3000,
                    });

                    // Memperbarui data dengan memanggil fetchDataSiswas
                    fetchDataPeminjamans();
                })
                .catch((error) => {
                    Swal.fire({
                        type: 'error',
                        icon: 'error',
                        title: 'Terjadi Kesalahan!',
                        text: error.response?.data?.message || 'Gagal menghapus data',
                    });
                });
        }
    };
   
    return (
       <div className="container">
        <div className="page-header">
                      <h3 className="fw-bold mb-3">Data Peminjaman</h3>
            <ul className="breadcrumbs mb-3">

                      <li className="nav-home">
              <a href="/">
                <i className="icon-home"></i>
              </a>
            </li>
            </ul>
            </div>
    <div className="col-md-12">
      <div className="card border-0 rounded shadow-lg">
        <div className="card-header">
        <Link to="/peminjamans/create" className="btn btn-md btn-success rounded shadow border-0 mb-3">TAMBAH PEMINJAMAN</Link>
        <Link to="/peminjamans/rekap"className='btn btn-info rounded shadow border-0 mb-3 float-end'><PrintIcon/></Link>
          </div>
        <div className="card-body">
          <div className="table-responsive">
         
            <table
              id="basic-datatables"
              className="display table table-striped table-hover"
            >
              <thead>
                <tr>
                <th >Siswa</th>
                <th >Petugas</th>
                <th >Tanggal Peminjaman</th>
                <th >Detail Peminjaman</th>
                <th  style={{ 'width': '15%' }}>Actions</th>
                </tr>
              </thead>
              <tfoot>
                <tr>
                <th >Siswa</th>
                <th >Petugas</th>
                <th >Tanggal Peminjaman</th>
                <th >Detail Peminjaman</th>
                <th  style={{ 'width': '15%' }}>Actions</th>
                </tr>
              </tfoot>
              <tbody>
             { peminjamans.length > 0
                                            ?   peminjamans.map((peminjaman, index) => (
                                                    <tr key={ index }>
                                                        <td>{ peminjaman.siswa.nama }</td>
                                                        <td>{ peminjaman.user.name }</td>
                                                        <td>{ peminjaman.tanggal_peminjaman }</td>
                                                        <td className="text-center">
                                                        <div className="d-flex flex-column gap-2">
                                                         <Link to={`/detailpeminjamans/${peminjaman.id}`} className="btn btn-sm btn-primary rounded-sm shadow border-0 me-2">Detail</Link>
                                                         </div>
                                                            </td>
                                                         <td className="text-center">
                                                         <div className="d-flex flex-column gap-2">
                                                               <Link to={`/peminjamans/edit/${peminjaman.id}`} className="btn btn-sm btn-primary rounded-sm shadow border-0 me-2">EDIT</Link>
                                                            <button onClick={() => deletePeminjaman(peminjaman.id)} className="btn btn-sm btn-danger rounded-sm shadow border-0">DELETE</button>
                                                     </div>

                                                        </td>
                                                        
                                                    </tr>
                                                ))

                                            :   <tr>
                                                    <td colSpan="5" className="text-center">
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
