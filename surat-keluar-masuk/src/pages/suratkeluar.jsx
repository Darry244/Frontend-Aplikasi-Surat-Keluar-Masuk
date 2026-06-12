import { useState, useEffect, useRef } from "react";
import { Link, useLoaderData } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { Button } from "flowbite-react";
import generatePDF from "react-to-pdf";
import SuratKeluarComponent from "../components/SuratKeluarComponent";
import NavbarComponent from "../components/NavbarComponent";

export default function SuratKeluar() {
    const [suratKeluar, setSuratKeluar] = useState([]);
    const location = useLocation();
    const targetRef = useRef();

    async function getDataSuratKeluar() {
        try {
            const response = await fetch("http://localhost:3000/surat_keluar");
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result = await response.json();

            setSuratKeluar(result.data);
        } catch (error) {
            console.error(error.message);
        }
    }

    useEffect(() => {
        getDataSuratKeluar();
    }, []);

    console.log("Data", SuratKeluar);

    return (
        <>
        {/* <NavbarComponent /> */}
            <h1 className="text-3xl font-bold">Surat Keluar</h1>
            <br />
            <div className="flex gap-3 p-4">
                <Button color="red" onClick={() => generatePDF(targetRef, {filename: "data_surat_keluar.pdf"})}>
                    Ekspor PDF
                </Button>
            
                {/* <br /> */}
                <Link to="/buat_surat_keluar">
                <Button>Tambahkan Data</Button>
                </Link>
            </div>
            
            <br />

            <div ref={targetRef}>
               <SuratKeluarComponent SuratKeluar={suratKeluar} /> 
            </div>
            
        </>
    );
}