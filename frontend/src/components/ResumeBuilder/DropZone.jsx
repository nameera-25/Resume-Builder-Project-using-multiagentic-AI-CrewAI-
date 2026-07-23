import React from "react";
import { useDropzone } from "react-dropzone";

function ResumeDropzone({ onFileSelected }) {
  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles[0];
    console.log("Selected file:", file.name);
    onFileSelected(file);
  };

  const { getRootProps, getInputProps } = useDropzone({
    accept: { "application/pdf": [] },
    multiple: false,
    onDrop,
  });

  return (
    <div {...getRootProps()} className=" w-full
     border border-zinc-300 rounded-xl p-4 mt-6 text-center
     cursor-pointer bg-zinc-50 hover:bg-zinc-100 transition">
    
    <input {...getInputProps()} />
    <p className="text-zinc-600 flex flex-col items-center gap-2">
    <span className="text-2xl">📄</span>
    Drag and drop your resume PDF here, or click to select
    </p>
    </div>
  );
}

export default ResumeDropzone;
