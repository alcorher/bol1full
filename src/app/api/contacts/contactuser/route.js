import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

export async function GET(request) {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    const { data: contact, error } = await supabase.from("Contacto").select("*").eq("id", id);

    if (error) {
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }

    return new Response(JSON.stringify(contact), {
        status: 200,
        headers: { "Content-Type": "application/json" },
    });
}