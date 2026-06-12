import { useState, useEffect, useRef } from "react";
import { Link, useLoaderData } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { Button } from "flowbite-react";
import generatePDF from "react-to-pdf";
import NavbarComponent from "../components/NavbarComponent";
import SuratMasukComponent from "../components/SuratMasukComponent";

export default function SuratMasuk() {
    const [suratMasuk, setSuratMasuk] = useState([]);
    const location = useLocation();
    const targetRef = useRef();

    async function getDataSuratMasuk() {
        try {
            const response = await fetch("http://localhost:3000/surat_masuk");
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result = await response.json();

            setSuratMasuk(result.data);
        } catch (error) {
            console.error(error.message);
        }
    }

    useEffect(() => {
        getDataSuratMasuk();
    }, []);

    return (
        <>
        {/* <NavbarComponent /> */}
            <h1 className="text-3xl font-bold">Surat Masuk</h1>
            <br />
            <div className="flex gap-3 p-4">
                <Button color="red" onClick={() => generatePDF(targetRef, {filename: "data_surat_masuk.pdf"})}>
                    Ekspor PDF
                </Button>
            
                {/* <br /> */}
                <Link to="/buat_surat_masuk">
                <Button>Tambahkan Data</Button>
                </Link>
            </div>

            <br />

            <div ref={targetRef}>
                <SuratMasukComponent SuratMasuk={suratMasuk} />
            </div>
        </>
    );
}