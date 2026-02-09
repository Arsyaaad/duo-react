import React, { useState, useEffect } from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";


const RekapPeminjaman = () => {
    const [startDate, setStartDate] = useState("");
    const [endDate, setEndDate] = useState("");
    const [filteredData, setFilteredData] = useState([]);
    const [peminjamans, setPeminjamans] = useState([]);

    //define method
    const fetchDataPeminjamans = async () => {

        //fetch data from API with Axios
            const response = await fetch('http://127.0.0.1:8000/api/peminjamans');
            const result = await  response.json();
    
            if (result.success) {
                setPeminjamans(result.data);
            }
           
        }
    
    //run hook useEffect
    useEffect(() => {
        
        //call method "fetchDataPosts"
        fetchDataPeminjamans();

    }, []);

    const handleFilter = () => {
        const filtered = peminjamans.filter((item) => {
            const date = new Date(item.tanggal_peminjaman);
            return date >= new Date(startDate) && date <= new Date(endDate);
        });
        setFilteredData(filtered);
    };


    const generatePDF = () => {
        const doc = new jsPDF();
        const tableColumn = ["Siswa", "Petugas", "Tanggal Peminjaman"];
        const tableRows = [];


        const dataToExport = filteredData.length > 0 ? filteredData : peminjamans;


        dataToExport.forEach((item) => {
            const itemData = [item.siswa.nama, item.user.name, item.tanggal_peminjaman];
            tableRows.push(itemData);
        });

        

        doc.autoTable({
            head: [tableColumn],
            body: tableRows,
            startY: 35,
            headStyles: {
                fillColor: [28, 200, 138], // Warna hijau dalam format RGB
            },
        });
        
        const pageWidth = doc.internal.pageSize.width; // Lebar halaman

        doc.setFont("helvetica", "bold");
        doc.setFontSize(16);
        doc.text("Rekap Data Peminjaman", pageWidth / 2, 15, { align: "center" }); // Teks di tengah horizontal
        
        doc.setFont("helvetica", "normal");
        doc.setFontSize(12);
        doc.text("Inventaris SMK IT Baitul Aziz", pageWidth / 2, 22, { align: "center" }); // Teks di tengah horizontal
        
                // Footer dengan font kecil
        doc.setFont("helvetica", "normal");
        doc.setFontSize(10); // Ukuran font kecil untuk tanggal
        const pageHeight = doc.internal.pageSize.height; // Tinggi halaman
        doc.text(
            `Direkap pada: ${new Date().toLocaleDateString("id-ID")}`,
            doc.internal.pageSize.width / 2, // Tengah horizontal
            pageHeight - 10, // 10 unit dari bawah
            { align: "center" } // Rata tengah
        );
        doc.save("rekap-data-peminjaman.pdf");
    };


    return (
        <div style={styles.container}>
        <button onClick={() => window.history.back()} className="btn btn-secondary">Kembali</button>                                    

            <h1 style={styles.header}>Rekap Data Peminjaman</h1>
            <div style={styles.filterContainer}>
                <input
                    type="date"
                    onChange={(e) => setStartDate(e.target.value)}
                    style={styles.dateInput}
                />
                <input
                    type="date"
                    onChange={(e) => setEndDate(e.target.value)}
                    style={styles.dateInput}
                />
                <button onClick={handleFilter} style={styles.button}>
                    Filter
                </button>
                <button onClick={generatePDF} style={styles.button}>
                    Download PDF
                </button>
            </div>
            <table style={styles.table}>
                <thead>
                    <tr style={styles.tableHeader}>
                        <th style={styles.tableCell}>Siswa</th>
                        <th style={styles.tableCell}>User</th>
                        <th style={styles.tableCell}>Tanggal Peminjaman</th>
                    </tr>
                </thead>
                <tbody>
                    {(filteredData.length > 0 ? filteredData : peminjamans).map((p, index) => (
                        <tr key={index} style={styles.tableRow}>
                            <td style={styles.tableCell}>{p.siswa.nama}</td>
                            <td style={styles.tableCell}>{p.user.name}</td>
                            <td style={styles.tableCell}>{p.tanggal_peminjaman}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};


const styles = {
    container: {
        padding: "20px",
        minHeight: "100vh",
        backgroundColor: "#f8f9fa",
    },
    header: {
        textAlign: "center",
        color: "#333",
        marginBottom: "20px",
    },
    filterContainer: {
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "10px",
        marginBottom: "20px",
    },
    dateInput: {
        padding: "10px",
        fontSize: "14px",
        borderRadius: "4px",
        border: "1px solid #ccc",
    },
    button: {
        padding: "10px 15px",
        backgroundColor: "#007bff",
        color: "white",
        border: "none",
        borderRadius: "4px",
        cursor: "pointer",
        fontWeight: "bold",
    },
    table: {
        width: "100%",
        borderCollapse: "collapse",
        boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
        backgroundColor: "white",
    },
    tableHeader: {
        backgroundColor: "#007bff",
        color: "white",
        textAlign: "left",
    },
    tableRow: {
        borderBottom: "1px solid #ddd",
    },
    tableCell: {
        padding: "12px",
        borderBottom: "1px solid #ddd",
        textAlign: "center",
    },
};


export default RekapPeminjaman;



