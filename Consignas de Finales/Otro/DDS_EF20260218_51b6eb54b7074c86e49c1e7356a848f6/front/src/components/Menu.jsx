import React from 'react'
import { Link } from 'react-router-dom';
import './styles.css'

export default function Menu() {
    return (
        <div className="container_app">
            <h4>Desarrollo de Software</h4>
            <h6>Examen Final 19/02/2026</h6>
            <nav className='btn-group mt-3 pb-1'>
                <Link className='btn btn-primary' to='/registro'>Registrar Reserva</Link>
            </nav>
        </div>
    );
}