import { Card } from "flowbite-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import NavbarComponent from "../components/NavbarComponent";

export default function DetailSuratMasuk() {
    const {id} = useParams();

    const [suratMasuk, setSuratMasuk] = useState(null);

    async function getDataSuratMasuk() {
        try {
            const response = await fetch(
                `http://localhost:3000/surat_masuk/${id}`
            );

            if (!response.ok) {
                throw new Error("Gagal mengambil data");
            }

            // console.log(suratMasuk);
            // console.log(suratMasuk.image);
            const result = await response.json();
            setSuratMasuk(result.data);
        } catch (error) {
            console.error(error);
        }
    };

    useEffect(() => {
        getDataSuratMasuk();
    }, []);

    if (!suratMasuk) {
        return <h1>Data tidak ditemukan</h1>
    }

    console.log("Data Surat:", suratMasuk);
    console.log("Image:", suratMasuk.image);

    return (
        <>
            {/* <NavbarComponent /> */}

            <div className="max-w-5xl mx-auto p-6">
                {/* <h1 className="text-3xl font-bold mb-6">
                    Detail Surat Masuk
                </h1> */}

                <Card className="w-full">
                    <div className="mb-4 flex items-center justify-between">
                        <h5 className="text-xl font-bold leading-none text-gray-900 dark:text-white">Detail Surat Masuk</h5>
                        <Link to="/surat_masuk" className="text-sm font-medium text-cyan-600 hover:underline dark:text-cyan-500">
                        Kembali
                        </Link>
                    </div>
                    <div className="flow-root">
                        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
                        <li className="py-3 sm:py-4">
                            <div className="flex items-center space-x-4">
                            {/* <div className="shrink-0">
                                <Image
                                alt="Neil image"
                                height="32"
                                src="/images/people/profile-picture-1.jpg"
                                width="32"
                                className="rounded-full"
                                />
                            </div> */}
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-gray-900 dark:text-white">Nomor Surat Masuk</p>
                                {/* <p className="truncate text-sm text-gray-500 dark:text-gray-400">email@windster.com</p> */}
                            </div>
                            <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">{suratMasuk.nomor_surat_masuk}20</div>
                            </div>
                        </li>
                        <li className="py-3 sm:py-4">
                            <div className="flex items-center space-x-4">
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-gray-900 dark:text-white">Asal Surat</p>
                            </div>
                            <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
                                {suratMasuk.asal_surat}
                            </div>
                            </div>
                        </li>
                        <li className="py-3 sm:py-4">
                            <div className="flex items-center space-x-4">
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-gray-900 dark:text-white">Perihal</p>
                            </div>
                            <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">{suratMasuk.perihal}</div>
                            </div>
                        </li>
                        <li className="py-3 sm:py-4">
                            <div className="flex items-center space-x-4">
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-sm font-medium text-gray-900 dark:text-white">Tanggal Surat</p>
                            </div>
                            <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">{new Date(suratMasuk.tgl_surat).toLocaleDateString("id-ID")}</div>
                            </div>
                        </li>
                        <li className="py-3 sm:py-4">
                            <div className="flex items-center space-x-4">
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">Status</p>
                                </div>
                                <div className="inline-flex items-center text-base font-semibold text-gray-900 dark:text-white">
                                    {suratMasuk.status}
                                </div>
                            </div>
                        </li>
                        {/* <li className="py-3 sm:py-4">
                            <div className="flex items-center space-x-4">
                                <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-medium text-gray-900 dark:text-white">Gambar Surat</p>
                                </div>
                                <div className="inline-flex items-center">
                                    <img src={`http://localhost:3000/uploads/${suratMasuk.image}`}/>
                                </div>
                            </div>
                        </li> */}
                        </ul>
                    </div>
                    </Card>
            </div>
        </>
    )
}