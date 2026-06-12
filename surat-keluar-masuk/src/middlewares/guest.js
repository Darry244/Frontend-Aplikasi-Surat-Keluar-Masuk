import { redirect } from "react-router-dom";

export function guest() {
    const token = localStorage.getItem("access_token");

        if (token) {
            return redirect("/daftar_pengguna")
        }

        return null;
    
}