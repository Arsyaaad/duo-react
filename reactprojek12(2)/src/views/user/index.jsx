//import useState dan useEffect
import { useState, useEffect } from 'react';

//import axios
import axios from 'axios';

export default function UserIndex() {

    //ini state
    const [users, setUsers] = useState([]);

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
            setUsers(response.data);
        })
    }
          
    //hook useEffect
    useEffect(() => {
        //call function "fetchData"
        fetchData();
    }, []);

    return (
        <div className="container mt-5 mb-5">
            <div className="row">
                <div className="col-md-12">
                    <div className="card border-0 rounded shadow">
                        <div className="card-body">
                            <table className="table table-bordered">
                                <thead className="bg-dark text-white">
                                    <tr>
                                        <th scope="col">Nama</th>
                                        <th scope="col">Email</th>
                                        <th scope="col">Password</th>
                                    </tr>
                                </thead>
                                <tbody>
                                                    <tr>
                                                        <td>{ users.name }</td>
                                                        <td>{ users.email }</td>
                                                        <td>{ users.password }</td>
                                                    </tr>

                                             
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}