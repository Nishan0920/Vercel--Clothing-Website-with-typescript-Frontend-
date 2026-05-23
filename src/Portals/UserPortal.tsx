import React, { type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useEffect } from "react";

interface DataPortalProps {
  children: ReactNode;
  isOpen: boolean;
  onClose: () => void;
}

const UserPortal: React.FC<DataPortalProps> = ({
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
    <div className="fixed inset-0 z-1000 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity cursor-pointer"
        onClick={onClose}
      />

      <div
        className="relative w-full 
        max-w-[95%]       
        sm:max-w-md       
        md:max-w-md      
        lg:max-w-lg     
        xl:max-w-xl      
        bg-white rounded-2xl shadow-2xl border border-gray-100 flex flex-col transform transition-all overflow-hidden z-10"
      >
        <div className="flex-1 p-6 sm:p-10 overflow-y-auto text-sm text-gray-600">
          {children}
        </div>
      </div>
    </div>,
    document.getElementById("Userportal-root")!,
  );
};

export default UserPortal;
