import { useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import s from "./Layout.module.css";
import ScrollToTop from "./ScrollToTop";



export default function Layout() {
    const [dark, setDark] = useState(
        () => localStorage.getItem("theme") === "dark"
    );
    useEffect(() => {
        document.documentElement.dataset.theme = dark ? "dark" : "light";
        localStorage.setItem("theme", dark ? "dark" : "light");
    }, [dark]);

    document.documentElement.dataset.theme =
    dark ? 'dark' : 'light';
    
    return (
        <div className={s.shell}>
            <ScrollToTop />
            <header className={s.header}>
                <Link className={s.logo} to="/">
                    創作帖
                </Link>
                <nav className={s.nav}>
                    <Link to="/">HOME</Link>

                    <Link to="/about">ABOUT</Link>

                    <Link to="/works">WORKS</Link>

                    <Link to="/news">NEWS</Link>

                    <Link to="/illustrations">ILLUSTRATIONS</Link>

                    <Link to="/characters">CHARACTERS</Link>

                    <Link to="/novels">NOVELS</Link>
                </nav>
                <button className={s.toggle} onClick={() => setDark((v) => !v)}>
                    {dark ? "LIGHT" : "DARK"}
                </button>
            </header>
            <main>
                <Outlet />
            </main>
            <footer className={s.footer}>
                <strong>創作帖</strong>
                <small>© Original_portfolio</small>
            </footer>
        </div>
    );
}
