import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="w-64 bg-blue-900 text-white p-5">
      <h1 className="text-2xl font-bold mb-8">
        Control Escolar
      </h1>

      <ul className="space-y-4">
        <li>
          <Link href="/">Dashboard</Link>
        </li>

        <li>
          <Link href="/alumnos">Alumnos</Link>
        </li>

        <li>
          <Link href="/carreras">Carreras</Link>
        </li>
      </ul>
    </div>
  );
}