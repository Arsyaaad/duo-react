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
        <div classNameName="container" style={{ marginTop: "50px" }}>
            <div classNameName="row justify-content-center">
                <div classNameName="col-md-12">
                    <div classNameName="card border-0 rounded shadow-sm">
                        <div classNameName="card-body">
                            SELAMAT DATANG <strong classNameName="text-uppercase">{user.name}</strong>
                            {/*conditional rendering*/}
                            {user.is_administrator === 0 ? (
                                <p>Sebagai Petugas</p>
                            ) : (
                                <p>Sebagai Administrator</p>
                            )}
                            <hr />
                            <button onClick={logoutHanlder} classNameName="btn btn-md btn-danger">LOGOUT</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )


}


export default Dashboard;


