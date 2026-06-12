import { useState } from "react";
import { Modal, Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { Link } from "react-router-dom";

export default function SuratMasukComponent ({SuratMasuk}) {
    const [pilihSuratMasuk, setPilihSuratMasuk] =useState(null);

    const handleDelete = async (id) => {
      const confirmDelete = window.confirm(
        "Apakah anda ingin menghapus data ini?"
      );
      try {
        const response = await fetch(
           `http://localhost:3000/surat_masuk/${id}`,
           {
            method: "DELETE",
           }
        );
        const result = await response.json();
        alert(result.message);
        window.location.reload();
      } catch (error) {
        console.error(error);
        alert("Gagal menghapus data");
      }
    }

    return (
        <div className="overflow-x-auto">
      <Table>
        <TableHead>
          <TableRow>
            <TableHeadCell>Nomor Surat</TableHeadCell>
            <TableHeadCell>Asal Surat</TableHeadCell>
            <TableHeadCell>Perihal</TableHeadCell>
            <TableHeadCell>Tanggal Surat</TableHeadCell>
            <TableHeadCell>Status</TableHeadCell>
            <TableHeadCell>Gambar</TableHeadCell>
            <TableHeadCell>Aksi</TableHeadCell>
          </TableRow>
        </TableHead>
        <TableBody className="divide-y">
            {SuratMasuk?.map((data) => (
                <TableRow key={data.id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
            <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
              {data.nomor_surat_masuk}
            </TableCell>
            <TableCell>{data.asal_surat}</TableCell>
            <TableCell>{data.perihal}</TableCell>
            <TableCell>{new Date(data.tgl_surat).toLocaleDateString("id-ID")}</TableCell>
            <TableCell>{data.status}</TableCell>
            <TableCell>
                <img src={data.image} alt="Berkas Surat Masuk" className="w-20 h-28 object-cover rounded" />
            </TableCell>
            <TableCell>
              <Link to="/buat_disposisi" state={{suratMasuk: data}}>
                Disposisikan
              </Link>
              <br />
              <Link to={`/detail_surat_masuk/${data.id}`}>
                Detail
              </Link>
              <br />
              <button onClick={() => handleDelete(data.id)} className="font-medium text-red-600 hover:underline dark:text-primary-500">
                Hapus
              </button>
            </TableCell>
          </TableRow>
            ))}
          
          
        </TableBody>
      </Table>
    </div>
    );
}