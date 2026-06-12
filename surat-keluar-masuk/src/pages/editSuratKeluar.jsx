// import { useParams } from "react-router-dom";
import { Button, Checkbox, Label, Select, TextInput, FileInput } from "flowbite-react";
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function EditSuratKeluar() {
    const navigate = useNavigate();
    const {id} = useParams();

    console.log("ID =", id);

    const [formData, setFormData] = useState({
        nomor_surat_keluar: "",
        terhadap_instansi: "",
        perihal: "",
        tgl_surat_keluar: "",
        status: ""
    });

    const [image, setImage] = useState(null);
    const [oldImage, setOldImage] = useState("");

    const getDetailSuratKeluar = async () => {
        try {
            const response =  await fetch(
                `http://localhost:3000/surat_keluar/${id}`
            );
            const result = await response.json();
            const data = result.data;

            
            setFormData({
                nomor_surat_keluar: data.nomor_surat_keluar,
                terhadap_instansi: data.terhadap_instansi,
                perihal: data.perihal,
                tgl_surat_keluar: data.tgl_surat_keluar,
                status: data.status,
            });
            setOldImage(data.image);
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
                `http://localhost:3000/surat_keluar/${id}`,
                {
                    method: "PUT",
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
            alert("Berhasil mengubah data");
            navigate("/surat_keluar");
        } catch (error) {
            console.error(error);
            alert(error.message);
        }
    };

    return (
        <div className="max-w-xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">Edit Surat Keluar</h1>

            <form className="flex max-w-md flex-col gap-4" onSubmit={handleSubmit}>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="nomorSurat">Nomer Surat</Label>
        </div>
        <TextInput id="nomorSurat" type="number" name="nomor_surat_keluar" value={formData.nomor_surat_keluar} required shadow onChange={handleChange} />
      </div>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="terhadap">Ditujukan Kepada</Label>
        </div>
        <TextInput id="terhadap" type="text" name="terhadap_instansi" value={formData.terhadap_instansi} required shadow onChange={handleChange} />
      </div>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="perihal">Perihal</Label>
        </div>
        <TextInput id="perihal" type="text" name="perihal" value={formData.perihal} required shadow onChange={handleChange} />
      </div>
      <div>
        <div className="mb-2 block">
          <Label htmlFor="tanggalSuratKeluar">Tanggal Surat Keluar</Label>
        </div>
        <TextInput id="tanggalSuratKeluar" type="date" name="tgl_surat_keluar" value={formData.tgl_surat_keluar} required shadow onChange={handleChange} />
      </div>
      <div>
        <div className="mb-2 block">
            <label>Status</label>
            <Select
            name="status"
            value={formData.status}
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
                Unggah Berkas Baru
            </Label>
            <FileInput type="file" accept="image/*" onChange={handleImageChange}/>
        </div>

        {!image && oldImage && (
            <div>
                <Label className="mb-2 block">
                    Gambar Eksisting
                </Label>
                <img src={`http://localhost:3000/uploads/${oldImage}`} alt="berkas lama" className="max-h-64" rounded border/>
            </div>
        )}

        {image && (
            <div>
                <Label className="mb-2 block">
                    Gambar terbaru
                </Label>
                <img src={URL.createObjectURL(image)} alt="Preview berkas" className="max-h-64 rounded border"/>
            </div>
        )}
      </div>
      
      <Button type="submit">Simpan data</Button>
    </form>
        </div>
    )
}

