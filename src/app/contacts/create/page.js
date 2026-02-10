

'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateContact() {
    const [nombre, setNombre] = useState('');
    const [apellidos, setApellidos] = useState('');
    const [correo, setCorreo] = useState('');
    const [numeroDeTelefono, setNumeroDeTelefono] = useState('');
    const [fechaNacimiento, setFechaNacimiento] = useState('');
    const [error, setError] = useState('');
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validación adicional
        if (!nombre.trim()) {
            setError('El nombre es obligatorio.');
            return;
        }
        if (!apellidos.trim()) {
            setError('Los apellidos son obligatorios.');
            return;
        }
        if (!correo.trim() || !/\S+@\S+\.\S+/.test(correo)) {
            setError('El correo electrónico es obligatorio y debe ser válido.');
            return;
        }
        if (!numeroDeTelefono.trim() || !/^\d+$/.test(numeroDeTelefono)) {
            setError('El número de teléfono es obligatorio y debe contener solo dígitos.');
            return;
        }
        if (!fechaNacimiento) {
            setError('La fecha de nacimiento es obligatoria.');
            return;
        }
        const birthDate = new Date(fechaNacimiento);
        const today = new Date();
        if (birthDate >= today) {
            setError('La fecha de nacimiento debe ser anterior a la fecha actual.');
            return;
        }

        const response = await fetch('/api/contacts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contacto: {
                    nombre: nombre.trim(),
                    apellidos: apellidos.trim(),
                    correo: correo.trim(),
                    numero_de_telefono: numeroDeTelefono.trim(),
                    fecha_nacimiento: fechaNacimiento,
                },
            }),
        });

        if (response.ok) {
            router.push('/contacts');
        } else {
            const data = await response.json();
            setError(data.error || 'Error al crear el contacto');
        }
    };

    return (
        <div>
            <h1>Crear Contacto</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="nombre">Nombre:</label>
                    <input
                        type="text"
                        id="nombre"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="apellidos">Apellidos:</label>
                    <input
                        type="text"
                        id="apellidos"
                        value={apellidos}
                        onChange={(e) => setApellidos(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="correo">Correo:</label>
                    <input
                        type="email"
                        id="correo"
                        value={correo}
                        onChange={(e) => setCorreo(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="numero_de_telefono">Número de Teléfono:</label>
                    <input
                        type="tel"
                        id="numero_de_telefono"
                        value={numeroDeTelefono}
                        onChange={(e) => setNumeroDeTelefono(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="fecha_nacimiento">Fecha de Nacimiento:</label>
                    <input
                        type="date"
                        id="fecha_nacimiento"
                        value={fechaNacimiento}
                        onChange={(e) => setFechaNacimiento(e.target.value)}
                        required
                    />
                </div>
                {error && <p style={{ color: 'red' }}>{error}</p>}
                <button type="submit">Crear Contacto</button>
            </form>
        </div>
    );
}