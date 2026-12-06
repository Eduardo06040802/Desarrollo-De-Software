const URL = 'http://localhost:3001/turnos';

// TODO: implementar GET /turnos
export async function getTurnos() {
    const res = await fetch(URL);
    return res.json();
}

// TODO: implementar POST /turnos
export async function saveTurno(turno) {
    const res = await fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(turno)
    });
    return res.json();
}
