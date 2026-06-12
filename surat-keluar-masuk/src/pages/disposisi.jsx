import { useState, useEffect, useRef } from "react";
import { Link, useLoaderData } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { Button } from "flowbite-react";
import generatePDF from "react-to-pdf";
import NavbarComponent from "../components/NavbarComponent";
import DisposisiComponent from "../components/DisposisiComponent";

export default function Disposisi() {
    const [disposisi, setDispoisi] = useState([]);
    const location = useLocation();
    const targetRef = useRef();

    async function getDataDisposisi() {
        try {
            const response = await fetch("http://localhost:3000/disposisi");
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }

            const result = await response.json();

            console.log("RESULT =", result);
            console.log("DATA =", result.data);
            console.log("IS ARRAY =", Array.isArray(result.data));


            setDispoisi(result.data.data);
        } catch (error) {
            console.error(error.message);
        }
    }

    useEffect(() => {
        getDataDisposisi();
    }, []);

    return (
        <>
            {/* <NavbarComponent /> */}
            <h1 className="text-3xl font-bold">Disposisi</h1>
            <br />
            <div className="flex gap-3 p-4">
                <Button color="red" onClick={() => generatePDF(targetRef, {filename: "data_disposisi.pdf"})}>
                    Ekspor PDF
                </Button>
            </div>

            <div ref={targetRef}>
                <DisposisiComponent Dps={disposisi} />
            </div>
        </>
    );
}