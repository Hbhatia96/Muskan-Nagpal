import { IMG } from "@/lib/site";

export function Icon({ file, w, h, className }) {
  return <img className={className} src={`${IMG}/${file}`} width={w} height={h} fetchPriority="low" alt="" />;
}

export function Lines({ lines }) {
  return lines.map((line, index) => (
    <span key={line}>
      {index > 0 ? <br /> : null}
      {line}
    </span>
  ));
}
