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
                                    <button onClick={() => window.history.back()} className="btn btn-secondary">Kembali</button>                                    

    <div className="row">
        <div className="col-md-12">
            <div className="card border-0 rounded shadow">
                <div className="card-body">
                    <h5 className="card-title">User Information</h5>
                    <div className="list-group">
                        <div className="list-group-item d-flex justify-content-between">
                            <strong>Nama:</strong>
                            <span>{users.name}</span>
                        </div>
                        <div className="list-group-item d-flex justify-content-between">
                            <strong>Email:</strong>
                            <span>{users.email}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

    )
}