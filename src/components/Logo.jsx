export default function Logo({ src, altText, width = 120, height = 40 }) {
  return <img src={src} alt={altText} width={width} height={height} style={{ objectFit: "contain" }} />;
}