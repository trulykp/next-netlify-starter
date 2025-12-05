export default function Header({ title, subtitle }) {
  return (
    <header>
      <h1 className="title">{title}</h1>
      {subtitle && <p className="subtitle">{subtitle}</p>}
    </header>
  );
}
