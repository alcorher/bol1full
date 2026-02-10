"use client";
import { use, useState, useEffect } from "react";

export default function ContactPage({ params }) {
    const [contacto, setContacto] = useState({});
    const  {id} = use(params);


    async function fetchContact(){
        const res = await fetch(`/api/contacts/contactuser?id=${id}`);
        const body = await res.json();

        setContacto(body);
    }

    useEffect(() => {
        fetchContact();
    }, [id]);
    

    return (
        <div>
            <h1>Contacto {id}</h1>
            <p>Nombre: {contacto.nombre}</p>
            <p>Apellido: {contacto.apellido}</p>
            <p>Email: {contacto.email}</p>
        </div>
    )
}