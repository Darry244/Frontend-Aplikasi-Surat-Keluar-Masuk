import { Button, Navbar, NavbarBrand, NavbarCollapse, NavbarLink, NavbarToggle } from "flowbite-react";
import logoDishub from "../assets/Dishub.png";
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import AuthProvider from "../contexts/AuthContext";

export default function NavbarComponent() {
  const auth = useContext(AuthContext);

  console.log("AUTH =", auth);

  const { isLogin, role, logout } = auth;

  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }


    return (
    <Navbar fluid rounded>
      <NavbarBrand href="https://flowbite-react.com">
        <img src={logoDishub} className="mr-3 h-6 sm:h-9" alt="Flowbite React Logo" />
        <span className="self-center whitespace-nowrap text-xl font-semibold dark:text-white">ASK-M DISHUB KOTA BOGOR</span>
      </NavbarBrand>
      <div className="flex md:order-2">

        {isLogin ? (
          <Button color="failure" onClick={handleLogout}>
            Keluar
          </Button>
        ) : (
          <Link to="/login">
            <Button>Masuk</Button>
          </Link>
        )}
        <NavbarToggle />
      </div>
      <NavbarCollapse>
        {isLogin && (
          <>
          <Link to="/">
          Beranda
          </Link>
          <Link to="/surat_keluar">
          Surat Keluar
          </Link>
          <Link to="/surat_masuk">
          Surat Masuk
          </Link>
          <Link to="/disposisi">
          Disposisi
          </Link>
          <Link to="/daftar_pengguna">
          Daftar Pengguna
          </Link>
          </>
        )}
        
        {isLogin && role === "Admin" && (
          <>
          
          </>
        )}
      </NavbarCollapse>
    </Navbar>
  );
}