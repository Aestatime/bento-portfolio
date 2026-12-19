"use client";
import { useEffect, useRef } from "react";

type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
};

export default function Modal({ open, onClose, title, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      document.body.style.overflow = "hidden"; // kunci scroll halaman
    }
    if (!open && dialog.open) {
      dialog.close();
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose} // dipanggil juga saat tekan Esc
      onClick={(e) => {
        if (e.target === ref.current) onClose(); // klik area gelap = tutup
      }}
      className="m-auto w-[min(90vw,42rem)] max-h-[85vh] overflow-y-auto rounded-3xl bg-white p-0 shadow-xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
    >
      <div className="p-8">
        <div className="mb-6 flex items-start justify-between">
          <h2 className="text-2xl font-bold">{title}</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-xl hover:bg-gray-200"
          >
            ×
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}