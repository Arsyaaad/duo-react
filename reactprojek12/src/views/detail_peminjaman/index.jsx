//import useState dan useEffect
import { useState, useEffect } from 'react';

//import api
import { useParams } from 'react-router-dom';
import Swal from 'sweetalert2';  // Import SweetAlert2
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

   const deleteDetailPeminjaman = async (id) => {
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
        await api.delete(`/api/detailpeminjamans/${id}`)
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
                fetchDataDetailPeminjamans();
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
                      <h3 className="fw-bold mb-3">Data Detail Peminjaman</h3>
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
        <Link to={`/detailpeminjamans/create/${id}`} className="btn btn-md btn-success rounded shadow border-0 mb-3">TAMBAH BARANG</Link>
        </div>
        <div className="card-body">
          <div className="table-responsive">
         
            <table
              id="basic-datatables"
              className="display table table-striped table-hover"
            >
              <thead>
                <tr>
                <th >Gambar</th>
                <th >Nama</th>
                <th  style={{ width: '15%' }}>Actions</th>
                </tr>
              </thead>
              <tfoot>
                <tr>
                <th >Gambar</th>
                <th >Nama</th>
                <th  style={{ width: '15%' }}>Actions</th>
                </tr>
              </tfoot>
              <tbody>
              {
                                        detail_peminjamans.length > 0
                                            ?   detail_peminjamans.map((detail_peminjaman, index) => (
                                                    <tr key={ index }>
                                                        <td>{ detail_peminjaman.barang.nama }</td>
                                                        <td className='text-center'>
                                                            <img src={detail_peminjaman.barang.image} alt={detail_peminjaman.barang.nama} width="200" className='rounded' />
                                                        </td>
                                                        <td className="text-center">
                                                        <div className="d-flex flex-column gap-2">
                                                            <Link to={`/detailpeminjamans/edit/${detail_peminjaman.id}`} className="btn btn-sm btn-primary rounded-sm shadow border-0 me-2">EDIT</Link>
                                                            <button onClick={() => deleteDetailPeminjaman(detail_peminjaman.id)} className="btn btn-sm btn-danger rounded-sm shadow border-0">DELETE</button>
                                                         </div>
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
