import { Button, Checkbox, Label, TextInput } from "flowbite-react";
import { useContext, useState } from "react";
import { Toast, ToastToggle } from "flowbite-react";
import { HiCheck, HiExclamation, HiX } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";

export default function Login() {
    const [formValue, setFormValue] = useState({
        name: "",
        password: ""
    });
    const [error, setError] = useState("");

    function handleSubmit() {
        if (formValue.name == "" || formValue.password == "") {
            setError("Nama dan Kata Sandi belum terisi")
        } else {
            setError("");
            loginProcess();
        }
    }

    const {checkLogin} = useContext(AuthContext);

    const navigate = useNavigate();

    async function loginProcess() {
        const url = "http://localhost:3000/login";
        try {
            const response = await fetch(url, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formValue),
            });
             if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
            }

            const result = await response.json();

            localStorage.setItem("access_token", result.token);
            // localStorage.setItem("refresh_token", result.refresh_token);
            
            checkLogin();
            navigate("/");
        } catch (error) {
            setError("Pastikan nama dan kata sandi sesuai.");
        }
    }

    return (
        <>
        {
            error != "" && (
            <div className="flex justify-end w-full pe-15">
                <Toast className="bg-red-100">
                        <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-100 text-red-500 dark:bg-red-800 dark:text-red-200">
                        <HiX className="h-5 w-5" />
                        </div>
                        <div className="ml-3 text-sm font-bold">{error}</div>
                        <ToastToggle />
                    </Toast>
            </div>
            )
        }
        <div className="block mx-auto my-25 w-4xl">
            <h1 className="font-bold text-center text-2xl">Login</h1>
          <form className="flex flex-col gap-4">
            <div>
                <div className="mb-2 block">
                <Label htmlFor="name1">Nama</Label>
                </div>
                <TextInput id="name1" type="text" placeholder="petugasdinasperhubungan" required onKeyUp={(e) => setFormValue({...formValue, name: e.target.value})} />
            </div>
            <div>
                <div className="mb-2 block">
                <Label htmlFor="password1">Kata Sandi</Label>
                </div>
                <TextInput id="password1" type="password" required onKeyUp={(e) => setFormValue({...formValue, password: e.target.value})} />
            </div>
            <div className="flex items-center gap-2">
                <Checkbox id="remember" />
                <Label htmlFor="remember">Remember me</Label>
            </div>
            <Button type="button" onClick={handleSubmit}>Masuk</Button>
          </form>
        </div>
        </>
    );
}