import { useState, useEffect, useRef } from "react";
import { Link, useLoaderData } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { Button } from "flowbite-react";
import generatePDF from "react-to-pdf";
import NavbarComponent from "../components/NavbarComponent";
import TableUserComponent from "../components/TableUserComponent";

export default function UserList() {
    const [daftarPengguna, setDaftarPengguna] = useState([]);
    const location = useLocation();
    const targetRef = useRef();

    async function getDataUser() {
        try {
            const response = await fetch("http://localhost:3000/users");
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }
            const result = await response.json();
            
            setDaftarPengguna(result.data);
        } catch (error) {
            console.error(error.message);
        }
    }

    useEffect(() => {
        getDataUser();
    }, []);


    return (
        <>
        {/* <NavbarComponent /> */}
        <h1 className="text-3xl font-bold">Daftar Pengguna</h1>
            <br />
            <div className="flex gap-3 p-4">
                <Button color="red" onClick={() => generatePDF(targetRef, {filename: "data_pengguna.pdf"})}>
                    Ekspor PDF
                </Button>
            
                <Link to="/buat_pengguna">
                <Button>Tambahkan Data</Button>
                </Link>
            </div>

            <div ref={targetRef}>
                <TableUserComponent User={daftarPengguna} />
            </div>
            
        </>
    );
}