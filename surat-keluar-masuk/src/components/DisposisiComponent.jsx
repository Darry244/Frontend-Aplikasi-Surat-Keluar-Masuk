import { useState } from "react";
import { Modal, Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { Link } from "react-router-dom";

export default function DisposisiComponent({Dps}) {
    
    return (
        <div className="overflow-x-auto">
      <Table>
        <TableHead>
          <TableRow>
            <TableHeadCell>Surat</TableHeadCell>
            <TableHeadCell>Nomor Surat</TableHeadCell>
            <TableHeadCell>Tanggal Dibuat</TableHeadCell>
            <TableHeadCell>Judul Berkas</TableHeadCell>
            <TableHeadCell>Tanggal Diterima</TableHeadCell>
            <TableHeadCell>Nomor Agenda</TableHeadCell>
            <TableHeadCell>Sifat</TableHeadCell>
            <TableHeadCell>Jumlah Lampiran</TableHeadCell>
            <TableHeadCell>Informasi Surat</TableHeadCell>
            <TableHeadCell>Ditujukan Ke</TableHeadCell>
            <TableHeadCell>Gambar</TableHeadCell>
            <TableHeadCell>Status</TableHeadCell>
            {/* <TableHeadCell>Aksi</TableHeadCell> */}
          </TableRow>
        </TableHead>
        <TableBody className="divide-y">
            {Dps?.map((data) => (
                <TableRow key={data.id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
            <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
              {data.surat}
            </TableCell>
            <TableCell>{data.nomor_surat}</TableCell>
            <TableCell>{new Date(data.tanggal_dibuat).toLocaleDateString("id-ID")}</TableCell>
            <TableCell>{data.judul_berkas}</TableCell>
            <TableCell>{new Date(data.tanggal_diterima).toLocaleDateString("id-ID")}</TableCell>
            <TableCell>{data.nomor_agenda}</TableCell>
            <TableCell>{data.sifat}</TableCell>
            <TableCell>{data.jumlah_lampiran} halaman</TableCell>
            <TableCell>{data.informasi_surat}</TableCell>
            <TableCell>{data.ditujukan_ke}</TableCell>
            <TableCell>
                <img src={data.image} alt="Berkas Disposisi" className="w-20 h-28 object-cover rounded" />
            </TableCell>
            <TableCell>{data.status}</TableCell>
            {/* <TableCell>
              <a href="#" className="font-medium text-primary-600 hover:underline dark:text-primary-500">
                Edit
              </a>
            </TableCell> */}
          </TableRow>
            ))}
          
        </TableBody>
      </Table>
    </div>
    );
}