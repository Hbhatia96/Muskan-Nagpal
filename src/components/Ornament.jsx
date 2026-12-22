export default function Ornament({ title, as: Title = "span" }) {
  return (
    <div className="ornament">
      <span className="ornament-line" />
      <i className="diamond" aria-hidden="true" />
      <Title className="ornament-title">{title}</Title>
      <i className="diamond" aria-hidden="true" />
      <span className="ornament-line" />
    </div>
  );
}
