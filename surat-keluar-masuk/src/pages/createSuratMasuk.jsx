import { Button, Checkbox, Label, Select, TextInput, FileInput } from "flowbite-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateSuratMasuk() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        nomor_surat_masuk: "",
        asal_surat: "",
        perihal: "",
        tgl_surat: "",
        status: ""
    });

    const [image, setImage] = useState(null);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleImageChange = (e) => {
        setImage(e.target.files[0]);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = new FormData();

            data.append(
                "nomor_surat_masuk",
                formData.nomor_surat_masuk,
            );
            data.append(
                "asal_surat",
                formData.asal_surat,
            );
            data.append(
                "perihal",
                formData.perihal,
            );
            data.append(
                "tgl_surat",
                formData.tgl_surat,
            );
            data.append(
                "status",
                formData.status,
            );

            if (image) {
                data.append("image", image);
            }

            const response = await fetch(
                "http://localhost:3000/surat_masuk",
                {
                    method: "POST",
                    body: data,
                }
            );
             const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message);
            }
            alert("Berhasil menambahkan data");
            navigate("/surat_masuk");
        } catch (error) {
            console.error(error);
            alert(error.message);
        }
    };

    return (
        <div className="max-w-xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">Buat Surat Masuk</h1>
            <form className="flex max-w-md flex-col gap-4" onSubmit={handleSubmit}>
            <div>
                <div className="mb-2 block">
                <Label htmlFor="nomorSurat2">Nomer Surat</Label>
                </div>
                <TextInput id="nomorSurat2" type="number" name="nomor_surat_masuk" placeholder="001" required shadow onChange={handleChange} />
            </div>
            <div>
                <div className="mb-2 block">
                <Label htmlFor="asalSurat">Asal Surat</Label>
                </div>
                <TextInput id="asalSurat" type="text" name="asal_surat" required shadow onChange={handleChange} />
            </div>
            <div>
                <div className="mb-2 block">
                <Label htmlFor="perihal2">Perihal</Label>
                </div>
                <TextInput id="perihal2" type="text" name="perihal" required shadow onChange={handleChange} />
            </div>
            <div>
                <div className="mb-2 block">
                <Label htmlFor="tanggalSuratMasuk">Tanggal Surat Masuk</Label>
                </div>
                <TextInput id="tanggalSuratMasuk" type="date" name="tgl_surat" required shadow onChange={handleChange} />
            </div>
            <div>
                <div className="mb-2 block">
                <label>Status</label>
                <Select
                name="status"
                onChange={handleChange}
                required
                >
                    <option value="">Pilih</option>
                    <option value="Diterima">Diterima</option>
                    <option value="Diproses">Diproses</option>
                    <option value="Diteruskan">Diteruskan</option>
                    <option value="Selesai">Selesai</option>
                </Select>
            </div>
            <div>
                <Label className="mb-2 block">
                    Unggah Berkas
                </Label>
                <FileInput type="file" accept="image/*" onChange={handleImageChange}/>
                </div>

                {/* Menampilkan gambar */}
                {image && (
                    <div>
                        <img src={URL.createObjectURL(image)} alt="Preview berkas" className="max-h-64 rounded border" />
                    </div>
                )}
            </div>
            
            <Button type="submit">Buat data</Button>
            </form>
        </div>
    );
}