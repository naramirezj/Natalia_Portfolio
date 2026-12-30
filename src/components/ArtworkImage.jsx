import { useId } from "react";

// Clip the website view to the artwork's actual edges. The source pixels,
// color profile, and original photo stay intact; no artwork is regenerated.
export default function ArtworkImage({ item, loading }) {
  const clipId = useId().replace(/:/g, "");
  if (!item.crop) return <img src={item.src} alt={item.alt} loading={loading} />;

  const { width, height, corners } = item.crop;
  const xs = corners.map(([x]) => x);
  const ys = corners.map(([, y]) => y);
  const left = Math.min(...xs);
  const top = Math.min(...ys);
  const cropWidth = Math.max(...xs) - left;
  const cropHeight = Math.max(...ys) - top;

  return (
    <svg className="artwork-crop" viewBox={`${left} ${top} ${cropWidth} ${cropHeight}`}
      width={cropWidth} height={cropHeight} role="img" aria-label={item.alt}>
      <defs><clipPath id={clipId}><polygon points={corners.map((point) => point.join(",")).join(" ")} /></clipPath></defs>
      <image href={item.src} width={width} height={height} clipPath={`url(#${clipId})`} />
    </svg>
  );
}
