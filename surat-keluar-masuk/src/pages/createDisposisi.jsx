import { Button, Checkbox, Label, Select, TextInput, FileInput } from "flowbite-react";
import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

export default function CreateDisposisi() {
    const location = useLocation();
    const suratMasuk = location.state?.suratMasuk;
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        id_surat_masuk: suratMasuk?.id || "",
        surat: suratMasuk?.asal_surat || "",
        tanggal_dibuat: new Date().toISOString().split("T")[0],
        judul_berkas: suratMasuk?.perihal || "",
        tanggal_diterima: "",
        nomor_agenda: "",
        sifat: "",
        jumlah_lampiran: "",
        informasi_surat: "",
        ditujukan_ke: "",
        status: "",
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
                "id_surat_masuk",
                formData.id_surat_masuk
            );
            data.append(
                "surat",
                formData.surat
            );
            data.append(
                "tanggal_dibuat",
                formData.tanggal_dibuat
            );
            data.append(
                "judul_berkas",
                formData.judul_berkas
            );
            data.append(
                "tanggal_diterima",
                formData.tanggal_diterima
            );
            data.append(
                "nomor_agenda",
                formData.nomor_agenda
            );
            data.append(
                "sifat",
                formData.sifat
            );
            data.append(
                "jumlah_lampiran",
                formData.jumlah_lampiran
            );
            data.append(
                "informasi_surat",
                formData.informasi_surat
            );
            data.append(
                "ditujukan_ke",
                formData.ditujukan_ke
            );
            data.append(
                "status",
                formData.status
            );

            if (image) {
                data.append("image", image);
            }

            const response = await fetch(
                "http://localhost:3000/disposisi",
                {
                    method: "POST",
                    body: data,
                }
            );
            const result = await response.json();
            if (!response.ok) {
                throw new Error(result.message);
            }
            alert("Berhasil mendisposisikan surat");
            navigate("/disposisi");
        } catch (error) {
            console.error(error);
            alert(error.message)
        }
    };

    console.log("FORM DATA =", formData);
    console.log("LOCATION STATE =", location.state);
    console.log("SURAT MASUK =", suratMasuk);

    return (
        <div className="max-w-xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-6">Buat Disposisi</h1>

            <form className="flex max-w-md flex-col gap-4" onSubmit={handleSubmit}>
                <div>
                    <div className="mb-2 block">
                    <Label htmlFor="idSuratMasuk">ID (Surat Masuk)</Label>
                    </div>
                    <TextInput id="idSuratMasuk" type="email" name="id_surat_masuk" value={formData.id_surat_masuk} readOnly shadow onChange={handleChange} />
                </div>
                <div>
                    <div className="mb-2 block">
                    <Label htmlFor="judulSurat">Judul Surat Masuk</Label>
                    </div>
                    <TextInput id="judulSurat" type="text" name="surat" value={formData.surat} readOnly shadow onChange={handleChange} />
                </div>
                <div>
                    <div className="mb-2 block">
                    <Label htmlFor="tanggal-dibuat">Perihal (Surat Keluar)</Label>
                    </div>
                    <TextInput id="tanggal-dibuat" type="date" name="tanggal_dibuat" value={formData.tanggal_dibuat} readOnly onChange={handleChange} />
                </div>
                <div>
                    <div className="mb-2 block">
                    <Label htmlFor="judul-berkas">Judul Berkas</Label>
                    </div>
                    <TextInput id="judul-berkas" type="text" name="judul_berkas" value={formData.judul_berkas} readOnly onChange={handleChange} />
                </div>
                <div>
                    <div className="mb-2 block">
                    <Label htmlFor="tanggal-diterima">Tanggal Diterima</Label>
                    </div>
                    <TextInput id="tanggal-diterima" type="date" name="tanggal_diterima" required shadow onChange={handleChange} />
                </div>
                <div>
                    <div className="mb-2 block">
                    <Label htmlFor="no-agenda">Nomer Agenda</Label>
                    </div>
                    <TextInput id="no-agenda" type="number" name="nomor_agenda" required shadow onChange={handleChange} />
                </div>
                <div>
                    <div className="mb-2 block">
                    <Label htmlFor="sifatSurat">Sifat</Label>
                    </div>
                    <TextInput id="sifatSurat" type="text" name="sifat" placeholder="Biasa/Luar Biasa" required shadow onChange={handleChange} />
                </div>
                <div>
                    <div className="mb-2 block">
                    <Label htmlFor="jmlh-lampiran">Jumlah Lampiran</Label>
                    </div>
                    <TextInput id="jmlh-lampiran" type="text" name="jumlah_lampiran" required shadow onChange={handleChange} />
                </div>
                <div>
                    <div className="mb-2 block">
                    <Label htmlFor="info-surat">Informasi Surat</Label>
                    </div>
                    <TextInput id="info-surat" type="text" name="informasi_surat" required shadow onChange={handleChange} />
                </div>
                <div>
                    <div className="mb-2 block">
                    <Label htmlFor="tujuan-surat">Ditujukan Kepada</Label>
                    </div>
                    <Select
                    id="tujuan-surat"
                    name="ditujukan_ke"
                    onChange={handleChange}
                    required
                    >
                        <option value="">Pilih</option>
                        <option value="Kepala Dinas">Kepala Dinas</option>
                        <option value="Sekretaris Dinas">Sekretaris Dinas</option>
                        <option value="Kabid Lalin">Kabid Lalin</option>
                        <option value="Kabid Angkutan">Kabid Angkutan</option>
                        <option value="Kabid Sarpras">Kabid Sarpras</option>
                        <option value="Subag Umpeg">Subag Umpeg</option>
                    </Select>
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
                            {/* <option value="Draft">Draft</option> */}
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
                <Button type="submit">Disposisikan Surat</Button>
                </form>
        </div>
    )
}