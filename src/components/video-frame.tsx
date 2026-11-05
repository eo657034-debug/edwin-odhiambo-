type Props = {
  src: string;
  poster?: string;
  label: string;
  meta: string;
  caption: string;
  aspect?: string;
  auto?: boolean;
  portrait?: boolean;
  silent?: boolean;
};

export default function VideoFrame({
  src,
  poster,
  label,
  meta,
  caption,
  aspect,
  auto = false,
  portrait = false,
  silent = false,
}: Props) {
  return (
    <figure
      className={`video-frame${portrait ? " video-frame--portrait" : ""}`}
      data-reveal
    >
      <div className="video-chrome">
        <span>{label}</span>
        <span>{meta}</span>
      </div>
      <video
        controls
        playsInline
        preload="metadata"
        poster={poster}
        aria-label={label}
        autoPlay={auto}
        loop={auto}
        muted={auto}
        style={aspect ? { aspectRatio: aspect } : undefined}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support embedded video.
      </video>
      <figcaption className="video-caption">
        <span>{caption}</span>
        <span>
          {silent ? "Silent walkthrough" : auto ? "Preview starts muted" : "Sound on"}
        </span>
      </figcaption>
    </figure>
  );
}
