import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import icon from '../img/header_icon.svg'
import close_icon from '../img/close.svg'
import arrow from '../img/blackarrow.svg'
import '../styles/header.css'


export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);


    return (
        <header className="header">
            <div className="header__logo">Epc <br/> Hunters</div>
            <nav className="header__nav header__nav--desktop">
                <a href="#" className="header__link">Loren Ipsum</a>
                <a href="#" className="header__link header__link--active">Loren Ipsum</a>
                <a href="#" className="header__link">Loren Ipsum</a>
            </nav>
            <button className="header__cta">
                Loren Ipsum
                <img src={icon} alt="header_icon" className="header__icon"/>
            </button>

            <button className="header__burger" onClick={() => setMenuOpen(true)}>
                <Menu className="header__burger-icon" />
            </button>


            {menuOpen && (
                <>
                    <div className="header__menu-backdrop" onClick={() => setMenuOpen(false)} />

                    <motion.div
                        initial={{ y: -100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -100, opacity: 0 }}
                        className="header__menu"
                    >
                        <div className="header__menu-top">
                            <div className="header__logo logo--dropdown">Epc <br/> Hunters</div>
                            <div className="button__container">
                                <div className="dropdown--text">Loren Ipsum</div>
                                <button className="header__menu-close" onClick={() => setMenuOpen(false)}>
                                    <img src={close_icon} alt="close-button" className="button--close"/>
                                </button>
                            </div>
                        </div>
                        <nav className="header__menu-nav">
                            <a href="#" className="header__menu-link">Loren Ipsum</a>
                            <a href="#" className="header__menu-link">Loren Ipsum</a>
                            <a href="#" className="header__menu-link">Loren Ipsum</a>
                        </nav>
                        <button className="header__cta cta--dropdown">
                            LOREN IPSUM
                            <img src={arrow} alt="header_icon" className="header__icon"/>
                        </button>
                    </motion.div>

                </>
                
            )}
        </header>
    );
}