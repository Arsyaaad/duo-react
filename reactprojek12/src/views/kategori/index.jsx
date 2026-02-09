//import useState dan useEffect
import { useState, useEffect } from 'react';

//import api
import api from '../../api';

//import Link
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';  // Import SweetAlert2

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

   const deleteKategori = async (id) => {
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
        await api.delete(`/api/kategoris/${id}`)
            .then(() => {
                // Menampilkan pesan sukses
                Swal.fire({
                    type: 'success',
                    icon: 'success',
                    title: 'Data Berhasil Dihapus!',
                    showConfirmButton: false,
                    timer: 3000,
                });

                // Memperbarui data dengan memanggil fetchDataKategoris
                fetchDataKategoris();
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

                      <h3 className="fw-bold mb-3">Data Kategori</h3>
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
        <Link to="/kategoris/create" className="btn btn-md btn-success rounded shadow border-0 mb-3">TAMBAH KATEGORI</Link>
        </div>
        <div className="card-body">
          <div className="table-responsive">
         
            <table
              id="basic-datatables"
              className="display table table-striped table-hover"
            >
              <thead>
                <tr>
                <th >Nama</th>
                <th  style={{ width: '15%' }}>Actions</th>
                </tr>
              </thead>
              <tfoot>
                <tr>
                <th >Nama</th>
                <th  style={{ width: '15%' }}>Actions</th>
                </tr>
              </tfoot>
              <tbody>
              {
                                        kategoris.length > 0
                                            ?   kategoris.map((kategori, index) => (
                                                    <tr key={ index }>
                                                        <td>{ kategori.nama }</td>
                                                        <td className="text-center">
                                                        <div className="d-flex flex-column gap-2">
                                                            <Link to={`/kategoris/edit/${kategori.id}`} className="btn btn-sm btn-primary rounded-sm shadow border-0 me-2">EDIT</Link>
                                                            <button onClick={() => deleteKategori(kategori.id)} className="btn btn-sm btn-danger rounded-sm shadow border-0">DELETE</button>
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
