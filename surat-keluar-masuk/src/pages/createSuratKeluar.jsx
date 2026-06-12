import { Button, Checkbox, Label, Select, TextInput, FileInput } from "flowbite-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function CreateSuratKeluar() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        nomor_surat_keluar: "",
        terhadap_instansi: "",
        perihal: "",
        tgl_surat_keluar: "",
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
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = new FormData();

            data.append(
                "nomor_surat_keluar",
                formData.nomor_surat_keluar
            );
            data.append(
                "terhadap_instansi",
                formData.terhadap_instansi
            );
            data.append(
                "perihal",
                formData.perihal
            );
            data.append(
                "tgl_surat_keluar",
                formData.tgl_surat_keluar
            );
            data.append(
                "status",
                formData.status
            );

            if (image) {
                data.append("image", image);
            }

            const response = await fetch(
                "http://localhost:3000/surat_keluar",
                {
                    method: "POST",
                    // headers: {
                    //     "Content-Type": "application/json",
                    // },
                    body: data,
                }
            );
            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message);
            }
            alert("Berhasil menambahkan data");
            navigate("/surat_keluar");
        } catch (error) {
            console.error(error);
            alert(error.message);
        }
    };

    return (
        <div className="max-w-xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">Buat Surat Keluar</h1>

            <form className="flex max-w-md flex-col gap-4" onSubmit={handleSubmit}>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="nomorSurat">Nomer Surat</Label>
        </div>
        <TextInput id="nomorSurat" type="number" name="nomor_surat_keluar" placeholder="1" required shadow onChange={handleChange} />
      </div>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="terhadap">Ditujukan Kepada</Label>
        </div>
        <TextInput id="terhadap" type="text" name="terhadap_instansi" placeholder="Nama instansi/terlampir" required shadow onChange={handleChange} />
      </div>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="perihal">Perihal</Label>
        </div>
        <TextInput id="perihal" type="text" name="perihal" placeholder="Perihal/surat" required shadow onChange={handleChange} />
      </div>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="tanggalSuratKeluar">Tanggal Surat Keluar</Label>
        </div>
        <TextInput id="tanggalSuratKeluar" type="date" name="tgl_surat_keluar" required shadow onChange={handleChange} />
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
                <option value="Sudah Ditandatangani">Sudah Ditandatangani</option>
                <option value="Draft">Draft</option>
                <option value="Diproses">Diproses</option>
                <option value="Terkirim">Terkirim</option>
            </Select>
        </div>
        <div>
            <Label className="mb-2 block">
                Unggah Berkas
            </Label>
            <FileInput type="file" accept="image/*" onChange={handleImageChange}/>
        </div>

        {image && (
            <div>
                <img src={URL.createObjectURL(image)} alt="Preview berkas" className="max-h-64 rounded border"/>
            </div>
        )}
      </div>
      
      <Button type="submit">Buat data</Button>
    </form>
        </div>
    );
}