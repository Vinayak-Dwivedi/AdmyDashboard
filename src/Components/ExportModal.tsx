"use client";
import { Dialog, Transition } from "@headlessui/react";
import { Fragment } from "react";

interface Props {
  open: boolean;
  setOpen: (open: boolean) => void;
  onExportPDF: () => void;
  onExportCSV: () => void;
}
export default function ExportModal({
  open,
  setOpen,
  onExportPDF,
  onExportCSV,
}: Props) {
  return (
    <Transition show={open} as={Fragment}>
      <Dialog as="div" className="relative z-30" onClose={setOpen}>
        <Transition.Child
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-30" />
        </Transition.Child>
        <div className="fixed inset-0 flex items-center justify-center">
          <Dialog.Panel className="max-w-md w-full bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6">
            <Dialog.Title className="text-lg font-bold">
              Export Data
            </Dialog.Title>
            <div className="mt-4 flex flex-col gap-3">
              <button
                onClick={onExportPDF}
                className="bg-brand text-white px-4 py-2 rounded-md hover:bg-brand-light"
              >
                Export PDF
              </button>
              <button
                onClick={onExportCSV}
                className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600"
              >
                Export CSV
              </button>
              <button
                onClick={() => setOpen(false)}
                className="mt-2 text-sm text-gray-500 hover:text-gray-700"
              >
                Close
              </button>
            </div>
          </Dialog.Panel>
        </div>
      </Dialog>
    </Transition>
  );
}
