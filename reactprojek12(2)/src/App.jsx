//import Link from react router dom
import { Link, useLocation, useNavigate, Route } from "react-router-dom";
//import routes
import Routes from './routes';
import axios from 'axios';
import BarangIndex from "./views/barang";
import SiswaIndex from "./views/siswa";
import Navbar from "./components/Navbar";
export default function App() {

  // gunakan useLocation untuk mendapatkan rute saat ini
  const location = useLocation();
  const navigate = useNavigate();

  // cek jika lokasi adalah register atau login
  const hideNavbar = location.pathname === '/register' || location.pathname === '/login';
 
  const isAdmin = localStorage.getItem('is_administrator') === '1';
  console.log('isAdmin :', isAdmin);

  const logoutHanlder = async () => {
    const token = localStorage.getItem("token");

    if(!token) {
      console.error('No Token Found');
      return;
    }


try {
    //set axios header dengan type Authorization + Bearer token
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
    //fetch Rest API
    await axios.post('http://localhost:8000/api/logout');


        //remove token from localStorage
        localStorage.removeItem("token");
        localStorage.removeItem("is_administrator");

        //redirect halaman login
        navigate('/login');

    }catch (error) {
      console.error('Logout failed:', error);
    }
    };


  return (
    <>
     {/* Tampilkan navbar hanya jika tidak di halaman register atau login */}
     {!hideNavbar && (
    <body className="sb-nav-fixed">
    <nav className="sb-topnav navbar navbar-expand navbar-dark bg-dark">
        <a className="navbar-brand ps-3" href="index.html">Start Bootstrap</a>
        <button className="btn btn-link btn-sm order-1 order-lg-0 me-4 me-lg-0" id="sidebarToggle" href="#!"><i className="fas fa-bars"></i></button>
        <form className="d-none d-md-inline-block form-inline ms-auto me-0 me-md-3 my-2 my-md-0">
          
        </form>
        <ul className="navbar-nav ms-auto ms-md-0 me-3 me-lg-4">
            <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" id="navbarDropdown" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false"><i className="fas fa-user fa-fw"></i></a>
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="navbarDropdown">
                    <li><a className="dropdown-item" href="#!">Settings</a></li>
                    <li><a className="dropdown-item" href="#!">Activity Log</a></li>
                    <li><hr className="dropdown-divider" /></li>
                    <li><a className="dropdown-item" href="#!">Logout</a></li>
                </ul>
            </li>
        </ul>
    </nav>
    <div id="layoutSidenav">
        <div id="layoutSidenav_nav">
            <nav className="sb-sidenav accordion sb-sidenav-dark" id="sidenavAccordion">
                <div className="sb-sidenav-menu">
                    <div className="nav">
                        <div className="sb-sidenav-menu-heading">Core</div>
                        <a className="nav-link" href="index.html">
                            <div className="sb-nav-link-icon"><i className="fas fa-tachometer-alt"></i></div>
                            Dashboard
                        </a>
                        <div className="sb-sidenav-menu-heading">Interface</div>
                        <a className="nav-link collapsed" href="#" data-bs-toggle="collapse" data-bs-target="#collapseLayouts" aria-expanded="false" aria-controls="collapseLayouts">
                            <div className="sb-nav-link-icon"><i className="fas fa-columns"></i></div>
                            Layouts
                            <div className="sb-sidenav-collapse-arrow"><i className="fas fa-angle-down"></i></div>
                        </a>
                        <div className="collapse" id="collapseLayouts" aria-labelledby="headingOne" data-bs-parent="#sidenavAccordion">
                            <nav className="sb-sidenav-menu-nested nav">
                                <a className="nav-link" href="layout-static.html">Static Navigation</a>
                            </nav>
                        </div>
                       
                        
                    </div>
                </div>
                <div className="sb-sidenav-footer">
                    <div className="small">Logged in as:</div>
                    Start Bootstrap
                </div>
            </nav>
        </div>
        <div id="layoutSidenav_content">
            <main>
                
                    
                    <Routes>
                  <Route path="/barangs" element={<BarangIndex />} />
                  <Route path="/siswas" element={<SiswaIndex />} />
                </Routes>

                
            </main>
            <footer className="py-4 bg-light mt-auto">
                <div className="container-fluid px-4">
                    <div className="d-flex align-items-center justify-content-between small">
                        <div className="text-muted">Copyright &copy; Your Website 2023</div>
                        <div>
                            <a href="#">Privacy Policy</a>
                            &middot;
                            <a href="#">Terms &amp; Conditions</a>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    </div>
</body>        
 )}
 {/* Render halaman yang ada di Routes */}
 {/* <Routes /> */}
</>
);
}


