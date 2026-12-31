"use client";

import { useState } from "react";

export function LogoUpload({ initialUrl }: { initialUrl?: string | null }) {
  const [preview, setPreview] = useState<string | null>(initialUrl || null);

  function onFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1024 * 1024) {
      alert("Le logo doit faire moins de 1 Mo.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPreview(reader.result as string);
    reader.readAsDataURL(file);
  }

  return (
    <div className="flex items-center gap-4">
      {preview ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={preview} alt="Logo" className="h-16 w-16 rounded-md border border-gray-200 object-contain" />
      ) : (
        <div className="flex h-16 w-16 items-center justify-center rounded-md border border-dashed border-gray-300 text-xs text-gray-400">
          Logo
        </div>
      )}
      <div>
        <input type="file" accept="image/*" onChange={onFileChange} className="text-sm" />
        <input type="hidden" name="companyLogoUrl" value={preview || ""} />
      </div>
    </div>
  );
}
