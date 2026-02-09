//import useState
import { useState, useEffect } from 'react';

//import useNavigate
import { useParams } from 'react-router-dom';

//import API
import api from '../../api';

export default function ProdukDetail() {

    //state validation
    const [produk, setProduk] = useState(null);

    //destruct ID
    const { id } = useParams();

    //method untuk mengambil detail post
    const fetchDetailProduk = async () => {
        try {
        //fetch data
        const response = await api.get(`/api/produks/${id}`)
                
                //assign response data ke state "post"
                setProduk(response.data.data);
            } catch (error) {
                console.error('Error fetching produk data:', error);
            }
    }

    //hook useEffect
    useEffect(() => {
        
        //call method "fetchDetailPost"
        fetchDetailProduk();

    }, [id]);

    if (!produk){
        return <div></div>
    }

return (
<div classNameName="container mt-5 mb-5">
        <div classNameName="row justify-content-center">
            <div classNameName="col-md-8">
                <div classNameName="card border-0 shadow-sm rounded">
                    <div classNameName="card-body">
                        {}
                        {produk.image && <img src={produk.image} alt={produk.nama_produk} classNameName="w-100 rounded" />}
                        <hr/>
                        <h4>{produk.nama_produk}</h4>
                        <p classNameName="tmt-3">
                            {produk.deskripsi}
                        </p>
                        <p classNameName="tmt-3">
                            Harga : Rp.{produk.harga}
                        </p>
                        <p classNameName="tmt-3">
                            Stok : {produk.stok}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
);}
