const URL = 'http://localhost:3001/especialidades';

// TODO: implementar GET /especialidades
export async function getEspecialidades() {
    const res = await fetch(URL);
    return res.json();
}
