"use client";
import { useEffect, useState } from "react";

export default function Contacts() {
let [contacts, setContacts] = useState([]);

async function fetchContacts() {
    const response = await fetch("/api/contacts");
    const data = await response.json();
    setContacts(data);
}

useEffect(() => {
    fetchContacts();
}, []);


async function deleteContact(id) {
    const response = await fetch("/api/contacts", {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ id }),
    });
    if (response.ok) {
        fetchContacts();
    } else {
        console.error("Failed to delete contact");
    }
}

return (
    <div className="p-10">
        <main className="">
            <h1 className="">
                Contactos
            </h1>
            <ul className="mt-6 w-full">
                {contacts.map((contact) => (
                    <li className="flex" key={contact.id} >
                        <p>{contact.nombre}</p>
                        <p>{contact.email}</p>
                        <button className="border px-4 py-2 rounded-md bg-blue-500 text-white hover:bg-blue-600" onClick={() => deleteContact(contact.id)}>
                            Borrar
                        </button>
                    </li>
                ))}
            </ul>
        </main>
    </div>
);
}