import React from 'react'
import { Link } from 'react-router-dom';
import './styles.css'

export default function Menu() {
    return (
        <div className="container_app">
            <h4>Turnos médicos</h4>
            <p className='text-muted mb-3'>Proyecto base para la consigna.</p>
            <nav className='btn-group mt-3 pb-1'>
                <Link className='btn btn-primary' to='/registro'>Registrar turno</Link>
                <Link className='btn btn-outline-primary' to='/consulta'>Ver turnos</Link>
            </nav>
        </div>
    );
}
