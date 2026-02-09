//import react router dom
import {BrowserRouter as Router ,Routes, Route } from "react-router-dom";

//import view homepage
import Home from '../views/home.jsx';

import Register from '../auth/Register.jsx';
import Login from "../auth/Login.jsx";
import Dashboard from "../auth/Dashboard.jsx";
import ProtectedRoute from "./ProtectedRoute.jsx";
import AdminOnly from "./AdminOnly.jsx";

//import view Siswa index
import SiswaIndex from '../views/siswa/index.jsx';
import SiswaCreate from '../views/siswa/create.jsx';
import SiswaEdit from '../views/siswa/edit.jsx';

//import view Barang index
import BarangIndex from '../views/barang/index.jsx';
import BarangCreate from '../views/barang/create.jsx';
import BarangDetail from '../views/barang/detail.jsx';
import BarangEdit from '../views/barang/edit.jsx';
import RekapBarang from '../views/barang/rekap.jsx';


//import view Kategori index
import KategoriIndex from '../views/kategori/index.jsx';
import KategoriCreate from '../views/kategori/create.jsx';
import KategoriEdit from '../views/kategori/edit.jsx';

//import view Peminjaman index
import PeminjamanIndex from '../views/peminjaman/index.jsx';
import PeminjamanCreate from '../views/peminjaman/create.jsx';
import PeminjamanEdit from '../views/peminjaman/edit.jsx';
import RekapPeminjaman from '../views/peminjaman/rekap.jsx';

//import view Petugas index
import PetugasIndex from '../views/petugas/index.jsx';
import PetugasCreate from '../views/petugas/create.jsx';
import PetugasEdit from '../views/petugas/edit.jsx';

import DetailPeminjamanIndex from '../views/detail_peminjaman/index.jsx';
import DetailPeminjamanCreate from '../views/detail_peminjaman/create.jsx';
import DetailPeminjamanEdit from '../views/detail_peminjaman/edit.jsx';


import UserIndex from '../views/user/index.jsx';



function RoutesIndex() {
    return (
        <Routes>

            {/* route "/" */}
            <Route path="/" element={<Dashboard />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />

            {/* route "/siswa" */}
            <Route path="/siswas" element={<ProtectedRoute><SiswaIndex/></ProtectedRoute>} />
            <Route path="/siswas/create" element={<ProtectedRoute><SiswaCreate/></ProtectedRoute>} />
            <Route path="/siswas/edit/:id" element={<ProtectedRoute><SiswaEdit/></ProtectedRoute>} />
           
            {/* route "/barang" */}
            <Route path="/barangs" element={<ProtectedRoute><BarangIndex/></ProtectedRoute>} />
            <Route path="/barangs/create" element={<ProtectedRoute><BarangCreate/></ProtectedRoute>} />
            <Route path="/barangs/detail/:id" element={<ProtectedRoute><BarangDetail/></ProtectedRoute>} />
            <Route path="/barangs/edit/:id" element={<ProtectedRoute><BarangEdit/></ProtectedRoute>} />
            <Route path="/barangs/rekap" element={<ProtectedRoute><RekapBarang/></ProtectedRoute>} />

            {/* route "/kategori" */}
            <Route path="/kategoris" element={<ProtectedRoute><KategoriIndex/></ProtectedRoute>} />
            <Route path="/kategoris/create" element={<ProtectedRoute><KategoriCreate/></ProtectedRoute>} />
            <Route path="/kategoris/edit/:id" element={<ProtectedRoute><KategoriEdit/></ProtectedRoute>} />

            {/* route "/peminjaman" */}
            <Route path="/peminjamans" element={<ProtectedRoute><PeminjamanIndex/></ProtectedRoute>} />
            <Route path="/peminjamans/create" element={<ProtectedRoute><PeminjamanCreate/></ProtectedRoute>} />
            <Route path="/peminjamans/edit/:id" element={<ProtectedRoute><PeminjamanEdit/></ProtectedRoute>} />
            <Route path="/peminjamans/rekap" element={<ProtectedRoute><RekapPeminjaman/></ProtectedRoute>} />

            {/* route "/petugas" */}
            <Route path="/petugas" element={<AdminOnly><PetugasIndex/></AdminOnly>} />
            <Route path="/petugas/create" element={<AdminOnly><PetugasCreate/></AdminOnly>} />
            <Route path="/petugas/edit/:id" element={<AdminOnly><PetugasEdit/></AdminOnly>} />

            <Route path="/detailpeminjamans/:id" element={<ProtectedRoute><DetailPeminjamanIndex/></ProtectedRoute>} />
            <Route path="/detailpeminjamans/create/:id" element={<ProtectedRoute><DetailPeminjamanCreate/></ProtectedRoute>} />
            <Route path="/detailpeminjamans/edit/:id" element={<ProtectedRoute><DetailPeminjamanEdit/></ProtectedRoute>} />

            <Route path="/user" element={<ProtectedRoute><UserIndex/></ProtectedRoute>} />

        </Routes>
    )
}

export default RoutesIndex