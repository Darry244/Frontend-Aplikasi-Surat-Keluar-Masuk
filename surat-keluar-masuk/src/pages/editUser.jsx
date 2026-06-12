import { Button, Checkbox, Label, Select, TextInput, FileInput } from "flowbite-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditUser() {
    const navigate = useNavigate();
    const {id} = useParams();
    
    const [formData, setFormData] = useState({
        name: "",
        password: "",
        role: ""
    });

    const getDetailUser = async () => {
        try {
            const response = await fetch(
                `http://localhost:3000/users/${id}`
            );
            const result = await response.json();
            const data = result.data;

            setFormData({
                name: data.name,
                password: data.password,
                role: data.role
            });
        } catch (error) {
            console.error(error);
            alert("Gagal mengambil data");
        }
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = new FormData();

            data.append(
                "name",
                formData.name
            );
            data.append(
                "password",
                formData.password
            );
            data.append(
                "role",
                formData.role
            );

            console.log(formData);

            const response = await fetch(
                `http://localhost:3000/users/${id}`,
                {
                    method: "PUT",
                    body: data,
                }
            );
            const result = await response.json();
            if (!response.ok) {
                alert(JSON.stringify(result.data));
            }
            alert("Berhasil mengubah data");
            navigate("/daftar_pengguna")
        } catch (error) {
            console.error(error);
            alert(error.message);
        }
    };

    return (
        <div className="max-w-xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">Edit Pengguna</h1>

            <form className="flex max-w-md flex-col gap-4" onSubmit={handleSubmit}>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="username">Nama Pengguna</Label>
        </div>
        <TextInput id="username" type="text" name="name" value={formData.name} placeholder="Deni Putra" required shadow onChange={handleChange} />
      </div>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="password">Kata Sandi</Label>
        </div>
        <TextInput id="password" type="password" name="password" value={formData.value} required shadow onSubmit={handleChange} />
      </div>
      <div>
        <div className="mb-2 block">
            <label>Role</label>
            <Select
            name="role"
            value={formData.value}
            shadow
            onChange={handleChange}
            required
            >
                <option value="">Pilih</option>
                <option value="User">User</option>
                <option value="Admin">Admin</option>
            </Select>
        </div>
      </div>
      <Button type="submit">Simpan data</Button>
    </form>
        </div>
    );
}