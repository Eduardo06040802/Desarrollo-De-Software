import React, { useEffect, useState } from "react";
// Asegúrate de importar el servicio correcto que creamos en el paso anterior
import changeRequestsService from "../services/changerequests.service.js"; 
import { Link } from "react-router-dom";

function Inicio() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  
  // Estado de los filtros
  // Requerimiento: Al cargar muestre las NO implementadas (false) 
  const [filtros, setFiltros] = useState({ 
      implementado: 'false', 
      aplicacion: '' 
  });

  // Función para buscar datos
  const load = async (filtrosAplicados) => {
    setLoading(true);
    try {
      const params = {};
      
      // Lógica para enviar los parámetros limpios
      if (filtrosAplicados.implementado !== '') {
          params.implementado = filtrosAplicados.implementado;
      }
      if (filtrosAplicados.aplicacion) {
          params.aplicacion = filtrosAplicados.aplicacion;
      }

      // Llamada al servicio
      const data = await changeRequestsService.getAll(params);
      setItems(data);
    } catch (e) {
      console.error(e);
      alert("Error al cargar listado");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Requerimiento: Carga inicial filtrada por 'No implementado'
    load({ implementado: 'false', aplicacion: '' });
  }, []);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFiltros({ ...filtros, [name]: value });
  };

  const aplicarFiltros = (e) => {
    e.preventDefault();
    load(filtros);
  };

  const limpiarFiltros = (e) => {
    e && e.preventDefault();
    const init = { implementado: 'false', aplicacion: '' };
    setFiltros(init);
    load(init);
  };

  return (
    <div className="container mt-4">
      <div className="banner">
        <h3 className="mb-0">Solicitudes de Cambio</h3>
        <small>Listado y actualización de estado</small>
      </div>
      <hr />

      {/* Requerimiento: Filtros por estado y aplicación [cite: 61] */}
      <form onSubmit={aplicarFiltros} className="row mb-3 align-items-end">
        <div className="col-md-3">
          <label className="form-label">Estado</label>
          <select 
            className="form-select" 
            name="implementado" 
            value={filtros.implementado} 
            onChange={handleFilterChange}
          >
            <option value="">Todos</option>
            <option value="true">Implementado</option>
            <option value="false">No implementado</option>
          </select>
        </div>
        <div className="col-md-3">
          <label className="form-label">Aplicación</label>
          <input 
            className="form-control" 
            name="aplicacion" 
            value={filtros.aplicacion} 
            onChange={handleFilterChange} 
            placeholder="Nombre aplicación" 
          />
        </div>
        <div className="col-md-3 d-flex gap-2">
          <button className="btn btn-primary" type="submit">Buscar / Filtrar</button>
          <button className="btn btn-secondary" onClick={limpiarFiltros}>Limpiar filtros</button>
        </div>
      </form>

      {loading ? (
        <div className="alert alert-info">Cargando...</div>
      ) : (
        <div className="table-responsive">
          <table className="table table-bordered">
            <thead className="table-dark">
              <tr>
                <th>ID</th>
                <th>Change Number</th>
                <th>Fecha Implementación</th>
                <th>Aplicación</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {items.map((it) => (
                <tr key={it.idChangeRequest}
                    // Requerimiento: Estilo diferente segun estado
                    className={it.implementado ? 'table-success' : 'table-danger'}
                >
                  <td>{it.idChangeRequest}</td>
                  <td>{it.changeNumber}</td>
                  <td>{new Date(it.fechaImplementacion).toLocaleDateString()}</td>
                  <td>{it.aplicacion}</td>
                  <td>
                      {it.implementado ? 
                        <span className="badge bg-success">Implementado</span> : 
                        <span className="badge bg-danger">Pendiente</span>
                      }
                  </td>
                  <td>
                    <Link className="btn btn-sm btn-light border" to={`/actualizar/${it.idChangeRequest}`}>
                      Editar Estado
                    </Link>
                  </td>
                </tr>
              ))}
              {items.length === 0 && <tr><td colSpan="6" className="text-center">No hay registros</td></tr>}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export { Inicio };