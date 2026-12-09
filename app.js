
/* Piebyte Invoice Portal - Supabase Authentication */

const SUPABASE_URL = "https://upknmekhouytszxtyvnb.supabase.co";
const SUPABASE_KEY = "sb_publishable_cXfrdXRb4f4olvw4ANLnrw_x6gM94Up";

let supabaseClient = null;

function loadSupabase() {
  if (supabaseClient) return Promise.resolve(supabaseClient);

  if (window.supabase) {
    supabaseClient = window.supabase.createClient(
      SUPABASE_URL,
      SUPABASE_KEY
    );
    return Promise.resolve(supabaseClient);
  }

  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2";
    script.onload = () => {
      supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
      );
      resolve(supabaseClient);
    };
    script.onerror = () => reject(new Error("Supabase library load failed"));
    document.head.appendChild(script);
  });
}

window.BytenexAuth = {
  client: () => loadSupabase(),

  login: async function(email, password) {
    try {
      const db = await loadSupabase();

      const { data, error } = await db.auth.signInWithPassword({
        email: email.trim(),
        password: password
      });

      if (error) throw error;

      const { data: admin, error: adminError } = await db
        .from("admin_users")
        .select("user_id")
        .eq("user_id", data.user.id)
        .maybeSingle();

      if (adminError || !admin) {
        await db.auth.signOut();
        throw new Error("This account is not authorized as an admin.");
      }

      return { success: true };
    } catch (error) {
      return {
        success: false,
        message: error.message || "Login failed."
      };
    }
  },

  requireLogin: async function() {
    try {
      const db = await loadSupabase();

      const { data: sessionData } = await db.auth.getSession();
      const user = sessionData.session?.user;

      if (!user) {
        location.replace("login.html");
        return false;
      }

      const { data: admin, error } = await db
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (error || !admin) {
        await db.auth.signOut();
        location.replace("login.html");
        return false;
      }

      return true;
    } catch (error) {
      console.error("Authentication error:", error);
      location.replace("login.html");
      return false;
    }
  },

  logout: async function() {
    const db = await loadSupabase();
    await db.auth.signOut();
    location.replace("login.html");
  }
};
