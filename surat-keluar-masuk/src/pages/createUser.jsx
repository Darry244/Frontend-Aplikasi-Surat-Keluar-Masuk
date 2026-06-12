import { Button, Checkbox, Label, Select, TextInput, FileInput } from "flowbite-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateUser() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        password: "",
        role: "",
    });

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
                "http://localhost:3000/users",
                {
                    method: "POST",
                    body: data,
                }
            );
            const result = await response.json();
            if (!response.ok) {
                alert(JSON.stringify(result.data));
            }
            alert("Berhasil menambahkan data");
            navigate("/daftar_pengguna")
        } catch (error) {
            console.error(error);
            alert(error.message);
        }
    };

    return (
        <div className="max-w-xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">Buat Pengguna Baru</h1>

            <form className="flex max-w-md flex-col gap-4" onSubmit={handleSubmit}>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="username">Nama Pengguna</Label>
        </div>
        <TextInput id="username" type="text" name="name" placeholder="Deni Putra" required shadow onChange={handleChange} />
      </div>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="password">Kata Sandi</Label>
        </div>
        <TextInput id="password" type="password" name="password" required shadow onSubmit={handleChange} />
      </div>
      <div>
        <div className="mb-2 block">
            <label>Role</label>
            <Select
            name="role"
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
      <Button type="submit">Simpan</Button>
    </form>
        </div>
    );
};