import { useId } from "react";

// Both lockups use the original artwork. Map the red channel to orange ink on a transparent background.
export function Wordmark({ hero }: { hero?: "zh" | "en" }) {
  const id = useId().replaceAll(":", "");
  const view = hero === "zh" ? "368 766 1316 316" : hero === "en" ? "458 1158 1068 112" : "285 705 1430 620";
  return <svg role="img" aria-label={hero === "zh" ? "未知边界" : "Boundary Unknown"}
    className={hero ? "w-full" : "w-28 md:w-32"} viewBox={view}>
    <title>{hero === "zh" ? "未知边界" : "Boundary Unknown"}</title>
    <defs><filter id={id} colorInterpolationFilters="sRGB">
      <feColorMatrix values="0 0 0 0 1  0 0 0 0 .46  0 0 0 0 .12  -1 0 0 1 0"/>
    </filter></defs>
    <image href="/images/wordmark.png" width="2000" height="2000" filter={`url(#${id})`}/>
  </svg>;
}
