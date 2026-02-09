//import useState
import { useState, useEffect } from 'react';

//import useParams
import { useParams } from 'react-router-dom';

export default function BarangDetail() {

    //define state
    const [barang, setBarang] = useState(null);

    //destruct ID
    const { id } = useParams();

    //method untuk mengambil detail barang
    const fetchDetailBarang = async () => {
        try {
            //fetch data barang berdasarkan ID
            const response = await fetch(`http://127.0.0.1:8000/api/barangs/${id}`);
            const result = await response.json();

            //cek apakah respons berhasil
            if (result.success) {
                setBarang(result.data); // set data barang ke state
            }
        } catch (error) {
            console.error('Error fetching barang data:', error);
        }
    }

    //hook useEffect
    useEffect(() => {
        fetchDetailBarang();
    }, [id]);

    //jika data barang belum ada
    if (!barang) {
        return <div>Loading...</div>
    }

    //render data barang
    return (
        <div classNameName="container mt-5 mb-5">
            <div classNameName="row justify-content-center">
                <div classNameName="col-md-8">
                    <div classNameName="card border-0 shadow-sm rounded">
                        <div classNameName="card-body">
                            {barang.image && <img src={barang.image} alt={barang.nama} classNameName="w-100 rounded" />}
                            <hr />
                            <h4>{barang.nama}</h4>
                            <p classNameName="mt-3">Harga : Rp.{barang.harga}</p>
                            <p classNameName="mt-3">Sumber : {barang.sumber}</p>
                            <p classNameName="mt-3">Dapat pada tanggal : {barang.dapat_pada_tanggal}</p>
                            <p classNameName="mt-3">Kategori : {barang.kategori?.nama || 'Tidak ada kategori'}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
