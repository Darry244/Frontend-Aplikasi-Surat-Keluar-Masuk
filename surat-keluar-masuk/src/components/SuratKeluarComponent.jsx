import { useState } from "react";
import { Modal, Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { Link } from "react-router-dom";


export default function SuratKeluarComponent({SuratKeluar}) {
    // alert(
    //     JSON.stringify({
    //         modal: !!Modal,
    //         header: !!Modal?.Header,
    //         body: !!Modal?.Body,
    //     })
    // );
    // const [openModal, setOpenModal] = useState(false);
    const [pilihSurat, setPilihSurat] = useState(null);

    console.log("Modal =", Modal);
    console.log("Modal.Body =", Modal?.Body);
    console.log("Modal.Header =", Modal?.Header);

    const handleDelete = async (id) => {
      const confirmDelete =  window.confirm(
        "Apakah anda ingin menghapus data ini?"
      );
      try {
        const response = await fetch(
          `http://localhost:3000/surat_keluar/${id}`,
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
    };
    
    return (
    <div className="overflow-x-auto">
      <Table>
        <TableHead>
          <TableRow>
            <TableHeadCell>Nomor Surat</TableHeadCell>
            <TableHeadCell>Ditujukan Kepada</TableHeadCell>
            <TableHeadCell>Perihal</TableHeadCell>
            <TableHeadCell>Tanggal Surat</TableHeadCell>
            <TableHeadCell>Gambar</TableHeadCell>
            <TableHeadCell>Status</TableHeadCell>
            <TableHeadCell>Aksi</TableHeadCell>
          </TableRow>
        </TableHead>
        <TableBody className="divide-y">
            {SuratKeluar?.map((data) => (
                <TableRow key={data.id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
            <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
              {data.nomor_surat_keluar}
            </TableCell>
            <TableCell>{data.terhadap_instansi}</TableCell>
            <TableCell>{data.perihal}</TableCell>
            <TableCell>{new Date(data.tgl_surat_keluar).toLocaleDateString("id-ID")}</TableCell>
            <TableCell>
                <img
                src={data.image}
                alt="Berkas Surat Keluar"
                className="w-20 h-28 object-cover rounded"
                ></img>
            </TableCell>
            <TableCell>{data.status}</TableCell>
            <TableCell>
              <Link to={`/edit_surat_keluar/${data.id}`}>
                Edit
              </Link>
              <br />
              <Link to={`/detail_surat_keluar/${data.id}`}>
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

      {/* <Modal
      show={openModal}
      size="6xl"
      onClose={() => setOpenModal(false)}
      >
        <Modal.Header>
            Detail Surat Keluar
        </Modal.Header>

        <Modal.Body>
            {pilihSurat && (
                
            )}
        </Modal.Body>
      </Modal> */}
    </div>
  );
}