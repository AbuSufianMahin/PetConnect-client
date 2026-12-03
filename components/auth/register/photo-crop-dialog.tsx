"use client";

import { useState } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Slider } from "@/components/ui/slider";

export type PickedPhoto = { src: string; name: string };

// The largest side the saved photo keeps; a profile picture never shows bigger.
const maxSize = 512;

// Draws the chosen area inside a circle and returns it as a PNG file: the corners outside the circle stay transparent.
async function cropToFile({ src, name }: PickedPhoto, area: Area): Promise<File> {
  const image = new window.Image();
  image.src = src;
  await image.decode();

  const size = Math.min(area.width, maxSize);
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext("2d")!;
  context.beginPath();
  context.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
  context.clip();
  context.drawImage(image, area.x, area.y, area.width, area.height, 0, 0, size, size);

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/png"));
  if (!blob) throw new Error("Couldn't crop the photo");
  return new File([blob], `${name.replace(/\.[^.]+$/, "")}.png`, { type: "image/png" });
}

export function PhotoCropDialog({
  photo,
  onCancel,
  onSave,
}: {
  photo: PickedPhoto | null;
  onCancel: () => void;
  onSave: (file: File) => void;
}) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);

  // Each new photo starts centred and unzoomed.
  const reset = () => {
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setArea(null);
  };

  const cancel = () => {
    reset();
    onCancel();
  };

  const save = async () => {
    if (!photo || !area) return;
    const file = await cropToFile(photo, area);
    reset();
    onSave(file);
  };

  return (
    <Dialog open={!!photo} onOpenChange={(open) => !open && cancel()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Crop your photo</DialogTitle>
          <DialogDescription>Drag to move it, and zoom to fit the circle.</DialogDescription>
        </DialogHeader>

        <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-muted">
          {photo && (
            <Cropper
              image={photo.src}
              crop={crop}
              zoom={zoom}
              aspect={1}
              cropShape="round"
              showGrid={false}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={(_, pixels) => setArea(pixels)}
            />
          )}
        </div>

        <Slider
          aria-label="Zoom"
          min={1}
          max={3}
          step={0.01}
          value={[zoom]}
          onValueChange={(value) => setZoom(Array.isArray(value) ? value[0] : value)}
        />

        <DialogFooter>
          <Button variant="outline" onClick={cancel}>
            Cancel
          </Button>
          <Button onClick={save} disabled={!area}>
            Use photo
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
