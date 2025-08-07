import React from 'react';

const Modal = ({ isOpen, onClose, onConfirm, title, message, confirmText = 'Delete', cancelText = 'Cancel' }) => {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay fixed inset-0 z-50 flex items-center justify-center">
      <div className="modal-bg absolute inset-0 bg-black bg-opacity-30 backdrop-blur-sm"></div>
      <div className="modal-content relative bg-white rounded-xl shadow-lg p-8 z-10 min-w-[320px] max-w-[90vw] text-center">
        <div className="flex flex-col items-center">
          <div className="text-4xl text-red-500 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-12 h-12">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold mb-2">{title}</h2>
          <p className="mb-6 text-gray-700">{message}</p>
          <div className="flex justify-center gap-4">
            <button onClick={onClose} className="px-6 py-2 rounded bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold transition">{cancelText}</button>
            <button onClick={onConfirm} className="px-6 py-2 rounded bg-red-600 hover:bg-red-700 text-white font-semibold transition">{confirmText}</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal; 