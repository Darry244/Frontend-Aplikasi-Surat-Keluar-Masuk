import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import SuratKeluar from "../pages/suratkeluar";
import CreateSuratKeluar from "../pages/createSuratKeluar";
import EditSuratKeluar from "../pages/editSuratKeluar";
import UserList from "../pages/userList";
import CreateUser from "../pages/createUser";
import EditUser from "../pages/editUser";
import SuratMasuk from "../pages/suratMasuk";
import CreateSuratMasuk from "../pages/createSuratMasuk";
import DetailSuratMasuk from "../pages/detailSuratMasuk";
import Disposisi from "../pages/disposisi";
import CreateDisposisi from "../pages/createDisposisi";
import Login from "../pages/login";
import Template from "../Template";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Template />,
        children: [
            {
                path: "/",
                element: <App />
            },
            {
                path: "/surat_keluar",
                element: <SuratKeluar />
            },
            {
                path: "/buat_surat_keluar",
                element: <CreateSuratKeluar />
            },
            {
                path: "/edit_surat_keluar/:id",
                element: <EditSuratKeluar />
            },
            {
                path: "/daftar_pengguna",
                element: <UserList />
            },
            {
                path: "/buat_pengguna",
                element: <CreateUser />
            },
            {
                path: "/edit_pengguna/:id",
                element: <EditUser />
            },
            {
                path: "/surat_masuk",
                element: <SuratMasuk />
            },
            {
                path: "/buat_surat_masuk",
                element: <CreateSuratMasuk />
            },
            {
                path: "/detail_surat_masuk/:id",
                element: <DetailSuratMasuk />
            },
            {
                path: "/disposisi",
                element: <Disposisi />
            },
            {
                path: "/buat_disposisi",
                element: <CreateDisposisi />
            },
            {
                path: "/login",
                element: <Login />
            }
        ]
    }
])