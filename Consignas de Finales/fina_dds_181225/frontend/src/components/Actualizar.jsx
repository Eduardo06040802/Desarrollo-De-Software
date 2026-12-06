import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import changeRequestsService from "../services/changerequests.service.js"; 

function Actualizar() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Estado local para el checkbox
  const [esImplementado, setEsImplementado] = useState(false);

  useEffect(() => {
    const cargarItem = async () => {
      try {
        const data = await changeRequestsService.getById(id);
        setItem(data);
        // Inicializamos el checkbox con el valor de la BD
        setEsImplementado(data.implementado);
      } catch (e) {
        alert('No se pudo cargar la solicitud');
        navigate('/inicio');
      } finally {
        setLoading(false);
      }
    };
    cargarItem();
  }, [id, navigate]);

  const handleSubmit = async (ev) => {
    ev.preventDefault();
    try {
      // Requerimiento: Actualizar el estado (campo -> implementado) [cite: 62]
      await changeRequestsService.update(id, { implementado: esImplementado });
      alert('Actualizado correctamente');
      navigate('/inicio');
    } catch (e) {
      alert('Error al actualizar');
    }
  };

  if (loading) return <div className="container mt-4">Cargando...</div>;
  if (!item) return <div className="container mt-4">No encontrado</div>;

  return (
    <div className="container mt-4">
      <h3>Actualizar Estado de Solicitud</h3>
      <div className="card p-4" style={{ maxWidth: '500px' }}>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-bold">Change Number</label>
              <input className="form-control" value={item.changeNumber} readOnly disabled />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">Aplicación</label>
              <input className="form-control" value={item.aplicacion} readOnly disabled />
            </div>
            
            <div className="form-check mb-4 bg-light p-3 border rounded">
              <input
                className="form-check-input"
                type="checkbox"
                id="checkImplementado"
                checked={esImplementado}
                onChange={(e) => setEsImplementado(e.target.checked)}
                style={{ transform: 'scale(1.2)' }}
              />
              <label className="form-check-label ms-2" htmlFor="checkImplementado">
                <strong>Marcar como Implementado</strong>
              </label>
            </div>
            
            <div className="d-flex gap-2">
                <button className="btn btn-primary" type="submit">Guardar Cambios</button>
                <button className="btn btn-secondary" type="button" onClick={() => navigate('/inicio')}>Cancelar</button>
            </div>
          </form>
      </div>
    </div>
  );
}

export { Actualizar };