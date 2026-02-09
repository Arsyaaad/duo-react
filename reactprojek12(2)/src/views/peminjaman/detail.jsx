// //import useState
// import { useState, useEffect } from 'react';

// //import useParams
// import { useParams } from 'react-router-dom';

// export default function PeminjamanDetail() {

//     //define state
//     const [peminjaman, setPeminjaman] = useState(null);

//     //destruct ID
//     const { id } = useParams();

//     //method untuk mengambil detail barang
//     const fetchDetailPeminjaman = async () => {
//         try {
//             //fetch data barang berdasarkan ID
//             const response = await fetch(`http://127.0.0.1:8000/api/peminjamans/${id}`);
//             const result = await response.json();

//             //cek apakah respons berhasil
//             if (result.success) {
//                 setPeminjaman(result.data); // set data barang ke state
//             }
//         } catch (error) {
//             console.error('Error fetching peminjaman data:', error);
//         }
//     }

//     //hook useEffect
//     useEffect(() => {
//         fetchDetailPeminjaman();
//     }, [id]);

//     //jika data barang belum ada
//     if (!peminjaman) {
//         return <div>Loading...</div>
//     }

//     //render data barang
//     return (
//         <div classNameName="container mt-5 mb-5">
//             <div classNameName="row justify-content-center">
//                 <div classNameName="col-md-8">
//                     <div classNameName="card border-0 shadow-sm rounded">
//                         <div classNameName="card-body">
//                             {peminjaman.barang.image && <img src={peminjaman.barang.image} alt={peminjaman.barang.nama} classNameName="w-100 rounded" />}
//                             <hr />
//                             <h4>{peminjaman.barang.nama}</h4>
//                             <p classNameName="mt-3">{peminjaman.user.name}</p>
//                             <p classNameName="mt-3">{peminjaman.siswa.nama}</p>
//                             <p classNameName="mt-3">{peminjaman.barang.dapat_pada_tanggal}</p>
//                             <p classNameName="mt-3">{peminjaman.dapat_pada_tanggal}</p>
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </div>
        
//     );
// }
