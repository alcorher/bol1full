import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function GET(request) {
  const { data: contacts, error } = await supabase
    .from("Contacto")
    .select("*")
    .order("nombre", { ascending: true });

  return new Response(JSON.stringify(contacts), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}

export async function POST(request) {
  /**
   * Recibo
   * body.contacto.nombre
   * {
   * "contacto": {
   * "nombre": "Juanito",
   * "apellidos" : "Fernández"
   * "correo" : "juanito@gmail.com",
   * "numero_de_telefono": "123456789",
   * "fecha_nacimiento": "1990-01-01"
   * }
   * }
   */
  const body = await request.json();
  const { nombre, apellidos, correo, numero_de_telefono, fecha_nacimiento } =
    body.contacto;

  if (
    !nombre ||
    nombre == "" ||
    !apellidos ||
    apellidos == "" ||
    !correo ||
    correo == "" ||
    !numero_de_telefono ||
    numero_de_telefono == "" ||
    !fecha_nacimiento ||
    fecha_nacimiento == ""
  ) {
    return new Response(JSON.stringify({ error: "Datos incompletos" }), {
      status: 400,
      headers: { "Content-Type": "application/json" },
    });
  }

  const { data, error } = await supabase.from("Contacto").insert({
    nombre,
    apellidos,
    correo,
    numero_de_telefono,
    fecha_nacimiento,
  });

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(
    JSON.stringify({ message: "Contact created successfully", data }),
    {
      status: 201,
      headers: { "Content-Type": "application/json" },
    },
  );
}

export async function DELETE(request) {
  const body = await request.json();
  const id = body.id;

  const { data, error } = await supabase.from("Contacto").delete().eq("id", id);

  if (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  return new Response(
    JSON.stringify({ message: "Contact deleted successfully" }),
    {
      status: 200,
      headers: { "Content-Type": "application/json" },
    },
  );
}
