"use client";
import { Dialog, DialogPanel } from "@headlessui/react";
import { AnimatePresence, motion } from "framer-motion";
import { SpecialZoomLevel, Worker, Viewer } from "@react-pdf-viewer/core";
import { defaultLayoutPlugin } from "@react-pdf-viewer/default-layout";
import "@react-pdf-viewer/core/lib/styles/index.css";
import "@react-pdf-viewer/default-layout/lib/styles/index.css";
interface ShowCVProps {
  isOpen: boolean;
  setIsOpen: any;
}
export default function ShowCV({ isOpen, setIsOpen }: ShowCVProps) {
  const pdfUrl = "/Abdelrahman-Mamdouh-CV.pdf";
  const defaultLayoutPluginInstance = defaultLayoutPlugin();
  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <Dialog
            static
            open={isOpen}
            onClose={() => setIsOpen(false)}
            className="relative z-[999]"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50"
            />
            <div className="fixed inset-0 flex w-screen items-center justify-center p-4">
              <DialogPanel
                as={motion.div}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="space-y-4 bg-white rounded-lg w-11/12  h-full p-2"
              >
                <Worker
                  workerUrl={
                    "https://unpkg.com/pdfjs-dist@3.11.174/build/pdf.worker.min.js"
                  }
                  className="w-full"
                >
                  <Viewer
                    fileUrl={pdfUrl}
                    defaultScale={SpecialZoomLevel.PageWidth}
                    plugins={[defaultLayoutPluginInstance]}
                    className="w-full h-full"
                  />
                </Worker>
              </DialogPanel>
            </div>
          </Dialog>
        )}
      </AnimatePresence>
    </>
  );
}
