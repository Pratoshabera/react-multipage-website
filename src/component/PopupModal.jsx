import React from "react";
import { motion } from "framer-motion";

const PopupModal = ({ children, onClose }) => {
    return (
        <div
            onClick={(e) => e.target === e.currentTarget && onClose()}
            className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex justify-center items-center z-50"
        >
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl shadow-xl p-8 w-[90%] max-w-md relative"
            >
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-2xl"
                >
                    ×
                </button>

                {/* Popup Content */}
                <div className="text-center">{children}</div>
            </motion.div>
        </div>
    );
};

export default PopupModal;
