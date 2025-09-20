import { Dialog } from "@headlessui/react";
import '../styles/modal.css'
import close_icon from '../img/close.svg'


export default function InfoModal({ isOpen, onClose }) {
    return (
        <Dialog open={isOpen} onClose={onClose} className={`modal ${isOpen ? "open" : ""}`} unmount={false}>
            <div className="modal__backdrop" aria-hidden="true" />
           
            <div className="modal__container">
                <Dialog.Panel className="modal__panel">
                    <button className="modal__close" onClick={onClose}>
                        <img src={close_icon} alt="close-button" className="button--close"/>
                    </button>
                    <p className="modal__content">
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
                        In accusantium, aliquid ab doloribus quo possimus minus dolorem. 
                        Sequi explicabo quidem rem veniam rerum itaque consectetur accusamus, 
                        impedit molestiae ut enim! Lorem ipsum dolor sit, 
                        amet consectetur adipisicing elit. 
                        In accusantium, aliquid ab doloribus quo possimus minus dolorem. 
                        Sequi explicabo quidem rem veniam rerum itaque consectetur accusamus,
                        impedit molestiae ut enim! Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
                        In accusantium, aliquid ab doloribus quo possimus minus dolorem. 
                        Sequi explicabo quidem rem veniam rerum itaque consectetur accusamus, 
                        impedit molestiae ut enim! Lorem ipsum dolor sit, amet consectetur adipisicing elit. 
                        In accusantium, aliquid ab doloribus quo possimus minus dolorem. 
                        Sequi explicabo quidem rem veniam rerum itaque consectetur accusamus, 
                        impedit molestiae ut enim!
                    </p>
                </Dialog.Panel>
            </div>
        </Dialog>
    );
}