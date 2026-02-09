// Import useState, useEffect dan SweetAlert2
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';  // Import SweetAlert2
import api from '../../api';

export default function SiswaIndex() {

    // State untuk menyimpan data siswa
    const [siswas, setSiswas] = useState([]);

    // Fungsi untuk mengambil data siswa
    const fetchDataSiswas = async () => {
        await api.get('/api/siswas')
            .then(response => {
                setSiswas(response.data.data.data);
            });
    };

    // Hook useEffect untuk fetch data ketika komponen pertama kali di-render
    useEffect(() => {
        fetchDataSiswas();
    }, []);

    // Fungsi untuk menghapus siswa
    const deleteSiswa = async (id) => {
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
            await api.delete(`/api/siswas/${id}`)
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
                    fetchDataSiswas();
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
                      <h3 className="fw-bold mb-3">Data Siswa</h3>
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
          <Link to="/siswas/create" className="btn btn-md btn-success rounded shadow border-0 mb-3" >TAMBAH SISWA</Link>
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
                <th >Kelas</th>
                <th >Jurusan</th>
                <th  style={{ width: '15%' }}>Actions</th>
                </tr>
              </thead>
              <tfoot>
                <tr>
                <th >Gambar</th>
                 <th >Nama</th>
                <th >Kelas</th>
                <th >Jurusan</th>
                <th  style={{ width: '15%' }}>Actions</th>
                </tr>
              </tfoot>
              <tbody>
              {siswas.length > 0 ? (
                                        siswas.map((siswa) => (
                                            <tr key={siswa.id}>
                                                <td className="text-center">
                                                    <img src={siswa.image} alt={siswa.nama} width="200" className="rounded" />
                                                </td>
                                                <td>{siswa.nama}</td>
                                                <td>{siswa.kelas}</td>
                                                <td>{siswa.jurusan}</td>
                                                <td className="text-center">
                                                <div className="d-flex flex-column gap-2">
                                                    <Link
                                                        to={`/siswas/edit/${siswa.id}`}
                                                        className="btn btn-sm btn-primary rounded-sm shadow border-0 me-2"
                                                    >
                                                        EDIT
                                                    </Link>
                                                    <button
                                                        onClick={() => deleteSiswa(siswa.id)}
                                                        className="btn btn-sm btn-danger rounded-sm shadow border-0"
                                                    >
                                                        DELETE
                                                    </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    ) : (
                                        <tr>
                                            <td colSpan="4" className="text-center">
                                                <div className="alert alert-danger mb-0">
                                                    Data Belum Tersedia!
                                                </div>
                                            </td>
                                        </tr>
                                    )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
</div>
    );
}
