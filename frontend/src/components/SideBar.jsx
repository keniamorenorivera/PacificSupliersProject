import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 text-white h-screen p-5 fixed">
      <h1 className="text-2xl font-bold mb-8">
        Pacific Suppliers
      </h1>

      <nav className="flex flex-col gap-4">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/clients">Clientes</Link>
        <Link to="/activities">Actividades</Link>
        <Link to="/pipeline">Seguimiento</Link>
        <Link to="/orders">Pedidos</Link>
        <Link to="/inventory">Inventario</Link>
        <Link to="/users">Usuarios</Link>
      </nav>
    </div>
  );
}

export default Sidebar;