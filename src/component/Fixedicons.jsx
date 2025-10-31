import React, { useState } from 'react'
import { FaPhoneAlt, FaArrowRight, FaHandHoldingUsd, FaCheckCircle, FaPhone, FaWhatsapp } from 'react-icons/fa';
import PopupModal from './PopupModal';

function Fixedicons() {
    //const [showCallPopup, setShowCallPopup] = useState(false);
    //const [showWhatsAppPopup, setShowWhatsAppPopup] = useState(false);
    const [popupType, setPopupType] = useState(null);
    const handleClose = () => setPopupType(null);

    return (
        <div>
            {/* Fixed Buttons */}
            <div className="fixed bottom-20 right-5 flex flex-col items-end gap-3 z-50">
                {/* Call button */}
                <div className="group relative flex items-center">
                    <span className="absolute right-14 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 translate-x-2 bg-gray-700 text-amber-400 text-sm rounded-md px-3 py-1 transition-all duration-300">
                        Call
                    </span>
                    <div onClick={() => setPopupType('call')} className="text-2xl rounded-full bg-amber-500 p-3 cursor-pointer hover:bg-gray-700 hover:text-amber-400 transition-colors duration-300">
                        <FaPhone />
                    </div>
                </div>

                {/* WhatsApp button */}
                <div className="group relative flex items-center">
                    <span className="absolute right-14 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 translate-x-2 bg-gray-700 text-green-600 text-sm rounded-md px-3 py-1 transition-all duration-300">
                        WhatsApp
                    </span>
                    <div onClick={() => setPopupType('whatsapp')} className="text-4xl rounded-full p-2.5 bg-green-600 cursor-pointer hover:bg-gray-700 hover:text-green-600 transition-colors duration-300">
                        <FaWhatsapp />
                    </div>
                </div>
            </div>


            {/* Popupmodal for call */}
            {/* <section>
                <PopupModal isOpen={showCallPopup}
                    onClose={() => setShowCallPopup(false)}
                    title="Call Us"
                    message="Dial +91-9876543210 to speak with our support team." />
            </section> */}


            {/* Popupmodal for whatsapp */}
            <section>
                {popupType && (
                    <PopupModal onClose={() => setPopupType(null)}>
                        {popupType === 'whatsapp' ? (
                            <>
                                <h2 className="text-xl font-bold mb-3">Chat on WhatsApp</h2>
                                <p className="mb-3">Would you like to start a chat on WhatsApp?</p>
                                <a
                                    href="https://wa.me/919876543210"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="bg-green-500 text-white px-4 py-2 rounded-lg"
                                >
                                    Open WhatsApp
                                </a>
                            </>
                        ) : (
                            <>
                                <h2 className="text-xl font-bold mb-3">Make a Call</h2>
                                <p className="mb-3">Would you like to call our support?</p>
                                <a
                                    href="tel:+919876543210"
                                    className="bg-blue-500 text-white px-4 py-2 rounded-lg"
                                >
                                    Call Now
                                </a>
                            </>
                        )}
                    </PopupModal>
                )}
            </section>
        </div>
    )
}

export default Fixedicons
