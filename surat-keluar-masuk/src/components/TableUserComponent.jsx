import { useState } from "react";
import { Modal, Table, TableBody, TableCell, TableHead, TableHeadCell, TableRow } from "flowbite-react";
import { Link } from "react-router-dom";

export default function TableUserComponent({User}) {
    const [pilihUser, setPilihUser] = useState(null);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Apakah anda ingin menghapus data ini?"
        );
        try {
            const response = await fetch(
                `http://localhost:3000/users/${id}`,
                {
                    method: "DELETE",
                }
            );
            const result = await response.json();
            alert(result.message);
            window.location.reload();
        } catch (error) {
            alert("Gagal menghapus data");
        }
    };

    return (
        <div className="overflow-x-auto">
      <Table striped>
        <TableHead>
          <TableHeadCell>Nomor</TableHeadCell>
          <TableHeadCell>Nama</TableHeadCell>
          <TableHeadCell>Role</TableHeadCell>
          <TableHeadCell>Dibuat</TableHeadCell>
          <TableHeadCell>Aksi</TableHeadCell>
          <TableHeadCell>
            <span className="sr-only">Edit</span>
          </TableHeadCell>
        </TableHead>
        <TableBody className="divide-y">
            {User?.map((data) => (
                <TableRow key={data.id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                <TableCell>{data.id}</TableCell>
            <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
              {data.name}
            </TableCell>
            <TableCell>{data.role}</TableCell>
            <TableCell>{new Date(data.createdAt).toLocaleDateString("id-ID")}</TableCell>
            <TableCell>
              <Link to={`/edit_pengguna/${data.id}`} className="font-medium text-primary-600 hover:underline dark:text-primary-500">
                Edit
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