
"use client";

import { useState } from "react";
import { ImagePlus, Video } from "lucide-react";
import { sitePath } from "./sitePath";

export function ImageSlot({
  title = "Add your photo",
  path,
  compact = false,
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
  className = "",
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
      src={sitePath(src)}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}

export function VideoSlot({
  path = "/videos/production.mp4",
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
          MP4 (H.264), landscape 16:9.
          The player supports mobile playback.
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
      poster={sitePath("/images/real-products/coconut-charcoal-cubes.jpg")}
      onError={() => setFailed(true)}
    >
      <source src={sitePath(path)} type="video/mp4" />
      Your browser does not support HTML video.
    </video>
  );
}
