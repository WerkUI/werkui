"use client";

import * as React from "react";
import { FileItem, FileUploader } from "@/registry/werkui/file-uploader";

const size = (bytes: number) => (bytes > 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1e3))} KB`);

export default function FileUploaderDemo() {
  const [files, setFiles] = React.useState<{ name: string; detail: string }[]>([{ name: "brand-guide.pdf", detail: "2.4 MB" }]);
  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <FileUploader multiple hint="PNG, SVG or PDF, up to 10 MB" onFiles={(next) => setFiles([...files, ...next.map((f) => ({ name: f.name, detail: size(f.size) }))])} />
      {files.map((f, i) => (
        <FileItem key={i} name={f.name} detail={f.detail} onRemove={() => setFiles(files.filter((_, x) => x !== i))} />
      ))}
      <FileItem name="hero-video.mp4" progress={64} />
      <FileItem name="old-logo.tiff" error="This type is not supported." />
    </div>
  );
}
