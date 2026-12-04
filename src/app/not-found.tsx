import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page">
      <h1>Página no encontrada</h1>
      <p className="lead" style={{ marginBottom: 24 }}>
        La dirección no existe o cambió.
      </p>
      <Link className="btn btn-p" href="/">
        Ir al inicio
      </Link>
    </main>
  );
}
