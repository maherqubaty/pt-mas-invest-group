"use client";

import { useState } from "react";
import { ImagePlus, Video } from "lucide-react";

const BASE_PATH = "/pt-mas-invest-group";

function assetPath(path) {
  if (!path) return path;

  // لا نغيّر الروابط الخارجية أو ملفات البيانات
  if (
    path.startsWith("http://") ||
    path.startsWith("https://") ||
    path.startsWith("data:") ||
    path.startsWith("blob:") ||
    path.startsWith("#")
  ) {
    return path;
  }

  // لا نضيف المسار مرتين
  if (path.startsWith(`${BASE_PATH}/`) || path === BASE_PATH) {
    return path;
  }

  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}

export function ImageSlot({
  title = "Add your photo",
  path,
  compact = false
}) {
  return (
    <div className={`media-slot${compact ? " media-slot-compact" : ""}`}>
      <ImagePlus size={compact ? 22 : 30} />
      <b>{title}</b>
      <code>{path}</code>
    </div>
  );
}

export function MediaImage({
  src,
  alt,
  title = "Add your photo",
  path = src,
  compact = false,
  className = ""
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <ImageSlot
        title={title}
        path={path}
        compact={compact}
      />
    );
  }

  return (
    <img
      className={className}
      src={assetPath(src)}
      alt={alt}
      onError={() => setFailed(true)}
    />
  );
}

export function VideoSlot({
  path = "/videos/production.mp4"
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="video-upload-slot">
        <Video size={42} />
        <h3>Production video</h3>
        <p>Add your factory video to this location:</p>
        <code>{path}</code>
        <small>
          MP4 (H.264), landscape 16:9. The player supports mobile playback.
        </small>
      </div>
    );
  }

  return (
    <video
      className="production-video"
      controls
      playsInline
      preload="metadata"
      poster={assetPath("/images/real-products/coconut-charcoal-cubes.jpg")}
      onError={() => setFailed(true)}
    >
      <source src={assetPath(path)} type="video/mp4" />
      Your browser does not support HTML video.
    </video>
  );
}
