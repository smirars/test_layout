import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ItemList from "./components/ItemList";
import InfoModal from "./components/InfoModal";
import bg from './img/background.avif'
import './styles/page.css'
import './App.css'
import './styles/fonts.css'


export default function LandingPage() {
const [isModalOpen, setIsModalOpen] = useState(false);


return (
<div className="page">

    <img
        src={bg}
        alt="Background"
        className="page__bg"
    />

    <div className="page__content">
        <Header />

        <Hero />

        <ItemList />

        <div className="page__info">
            <button
                onClick={() => setIsModalOpen(true)}
                className="button button--info"
            >
                INFO
            </button>
        </div>

        <InfoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
</div>
);
}