
import React, { useEffect, useRef, useState } from "react";
import { Trash2, Upload, User, Camera } from "lucide-react";

const ProfilePhotoSelector = ({ image, setImage }) => {
  const inputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  useEffect(() => {
    if (image && typeof image !== "string") {
      const preview = URL.createObjectURL(image);
      setPreviewUrl(preview);

      return () => {
        URL.revokeObjectURL(preview);
      };
    } else if (typeof image === "string") {
      setPreviewUrl(image);
    } else {
      setPreviewUrl(null);
    }
  }, [image]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(file);
      e.target.value = "";
    }
  };

  const handleRemoveImage = () => {
    setImage(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const onChooseFile = () => {
    inputRef.current?.click();
  };

  return (
    <div className="mb-7 flex flex-col items-center">
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        onChange={handleImageChange}
        className="hidden"
      />

      <div className="relative">
        {/* Profile Image */}
        <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-emerald-50 shadow-md ring-1 ring-slate-200">
          {previewUrl ? (
            <img
              src={previewUrl}
              alt="Profile preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <User size={46} className="text-emerald-600" />
          )}
        </div>

        {/* Upload / Change Photo */}
        <button
          type="button"
          onClick={onChooseFile}
          aria-label={previewUrl ? "Change profile photo" : "Upload profile photo"}
          className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-2 border-white bg-emerald-600 text-white shadow-md transition-all duration-200 hover:scale-110 hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-500/20"
        >
          {previewUrl ? (
            <Camera size={16} />
          ) : (
            <Upload size={16} />
          )}
        </button>

        {/* Remove Photo */}
        {previewUrl && (
          <button
            type="button"
            onClick={handleRemoveImage}
            aria-label="Remove profile photo"
            className="absolute -left-2 bottom-0 flex h-8 w-8 items-center justify-center rounded-full border-2 border-white bg-rose-500 text-white shadow-md transition-all duration-200 hover:scale-110 hover:bg-rose-600 focus:outline-none focus:ring-4 focus:ring-rose-500/20"
          >
            <Trash2 size={15} />
          </button>
        )}
      </div>

      <p className="mt-3 text-sm font-semibold text-slate-700">
        Profile Photo
      </p>

      <p className="mt-1 text-xs text-slate-400">
        Click the camera icon to upload or change your photo
      </p>
    </div>
  );
};

export default ProfilePhotoSelector;
