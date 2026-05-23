import React, { type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useEffect } from "react";

interface DataPortalProps {
  children: ReactNode;
  isOpen: boolean;
  onClose: () => void;
}

const DataPortal: React.FC<DataPortalProps> = ({
  children,
  isOpen,
  onClose,
}) => {
   useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-1000 flex items-center justify-center p-4 sm:p-6 md:p-10">
      
       
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

  
      <div className="relative w-full max-w-md sm:max-w-2xl md:max-w-4xl lg:max-w-5xl xl:max-w-4xl h-auto bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col transform transition-all overflow-hidden z-10">
        
        <div className="absolute right-4 top-2 md:right-6 md:top-4 text-2xl z-100 "><button className="cursor-pointer text-blue-800" onClick={onClose}><i className="fa-solid fa-xmark"></i></button></div>
        <div className="flex-1 p-6 sm:p-8 overflow-y-auto text-sm text-gray-600">
          {children}
        </div>

      </div>
    </div>,
    document.getElementById("portal-root")!
  );
};

export default DataPortal;