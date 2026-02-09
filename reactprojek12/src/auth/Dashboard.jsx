//import hook react
import React, { useState, useEffect } from 'react';


//import hook useHitory from react router dom
import { useNavigate } from 'react-router';


//import axios
import axios from 'axios';


function Dashboard() {


    //state user
    const [user, setUser] = useState({});


    //define history
    const navigate = useNavigate();


    //token
    const token = localStorage.getItem("token");


    //function "fetchData"
    const fetchData = async () => {


        //set axios header dengan type Authorization + Bearer token
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
        //fetch user from Rest API
        await axios.get('http://localhost:8000/api/user')
        .then((response) => {


            //set response user to state
            setUser(response.data);
        })
    }


    //hook useEffect
    useEffect(() => {


        //check token empty
        if(!token) {


            //redirect login page
            navigate('/login');
        }
       
        //call function "fetchData"
        fetchData();
    }, []);


    //function logout
    const logoutHanlder = async () => {


        //set axios header dengan type Authorization + Bearer token
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`
        //fetch Rest API
        await axios.post('http://localhost:8000/api/logout')
        .then(() => {


            //remove token from localStorage
            localStorage.removeItem("token");


            //redirect halaman login
            navigate('/login');
        });
    };


    return (
        <div className="container" style={{ marginTop: "50px" }}>
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card bg-white border-0 rounded shadow-lg"> {/* Menambahkan shadow-lg dan bg-white */}
                        <div className="card-header bg-primary text-white">
                            <h5 className="mb-0">INVENTARIS SEKOLAH SMK IT BAITUL AZIZ</h5>
                        </div>
                        <div className="card-body">
                            <p>
                                SELAMAT DATANG <strong className="text-uppercase">{user.name}</strong>
                            </p>
                            {/* Conditional Rendering */}
                            {user.is_administrator === 0 ? (
                                <p>Anda Login Sebagai Petugas</p>
                            ) : (
                                <p>Anda Login Sebagai Administrator</p>
                            )}
                        </div>
                        {/* Optional: Uncomment the logout button if needed */}
                        {/* <div className="card-footer text-center">
                            <button onClick={logoutHanlder} className="btn btn-md btn-danger">LOGOUT</button>
                        </div> */}
                    </div>
                </div>
            </div>
        </div>
    );
    
}    


export default Dashboard;


