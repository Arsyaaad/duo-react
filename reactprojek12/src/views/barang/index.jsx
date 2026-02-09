//import useState dan useEffect
import { useState, useEffect } from 'react';
//import api
import api from '../../api';
import PrintIcon from '@mui/icons-material/Print';

//import Link
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';  // Import SweetAlert2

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

    const deleteBarang = async (id) => {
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
            await api.delete(`/api/barangs/${id}`)
                .then(() => {
                    // Menampilkan pesan sukses
                    Swal.fire({
                        type: 'success',
                        icon: 'success',
                        title: 'Data Berhasil Dihapus!',
                        showConfirmButton: false,
                        timer: 3000,
                    });
    
                    // Memperbarui data dengan memanggil 
                    fetchDataBarangs();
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

//run hook useEffect
    useEffect(() => {
        
        //call method "fetchDat"
        fetchDataBarangs();

    }, []);

    return (
        <div className="container">
        <div className="page-header">

                      <h3 className="fw-bold mb-3">Data Barang</h3>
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
          <Link to="/barangs/create" className="btn btn-md btn-success rounded shadow border-0 mb-3" >TAMBAH BARANG BARU</Link>
          <Link to="/barangs/rekap" className='btn btn-info rounded shadow border-0 mb-3 float-end'><PrintIcon/></Link>
          </div>
        <div className="card-body">
          <div className="table-responsive">
         
            <table
              id="basic-datatables"
              className="display table table-striped table-hover"
            >
              <thead>
                <tr>
                  <th>Gambar</th>
                  <th>Nama</th>
                  <th>Harga</th>
                  <th>Sumber</th>
                  <th>Dapat Pada</th>
                  <th>Kategori</th>
                  <th style={{ 'width': '15%' }}>Actions</th>
                </tr>
              </thead>
              <tfoot>
                <tr>
                <th>Gambar</th>
                  <th>Nama</th>
                  <th>Harga</th>
                  <th>Sumber</th>
                  <th>Dapat Pada</th>
                  <th>Kategori</th>
                  <th style={{ 'width': '15%' }}>Actions</th>
                </tr>
              </tfoot>
              <tbody>
                            {
                                    barangs.length > 0
                                        ?   barangs.map((barang, index) => (
                                                <tr key={ index }>
                                                    <td className='text-center'>
                                                        <img src={barang.image} alt={barang.nama} width="200" className='rounded' />
                                                    </td>
                                                    <td>{ barang.nama }</td>
                                                    <td>Rp. { barang.harga }</td>
                                                    <td>{ barang.sumber }</td>
                                                    <td>{ barang.dapat_pada_tanggal }</td>
                                                    <td>{ barang.kategori.nama }</td>
                                                    <td className="text-center">
                                                    <div className="d-flex flex-column gap-2">
                                                    <Link
                                                        to={`/barangs/edit/${barang.id}`}
                                                        className="btn btn-sm btn-primary rounded-sm shadow border-0"
                                                    >
                                                        EDIT
                                                    </Link>
                                                    <button
                                                        onClick={() => deleteBarang(barang.id)}
                                                        className="btn btn-sm btn-danger rounded-sm shadow border-0"
                                                    >
                                                        DELETE
                                                    </button>
                                                    <Link
                                                        to={`/barangs/detail/${barang.id}`}
                                                        className="btn btn-sm btn-dark rounded-sm shadow border-0"
                                                    >
                                                        DETAIL
                                                    </Link>
                                                    </div>

                                                    </td>
                                                </tr>
                                            ))

                                        :   <tr>
                                                <td colSpan="7" className="text-center">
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
