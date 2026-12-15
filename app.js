
/* Piebyte Invoice Portal - Supabase Authentication */

const SUPABASE_URL = "https://upknmekhouytszxtyvnb.supabase.co";
const SUPABASE_KEY = "sb_publishable_cXfrdXRb4f4olvw4ANLnrw_x6gM94Up";

let supabaseClient = null;

function loadSupabase() {
    if (supabaseClient) {
        return Promise.resolve(supabaseClient);
    }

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
            if (!window.supabase) {
                reject(new Error("Supabase library unavailable."));
                return;
            }

            supabaseClient = window.supabase.createClient(
                SUPABASE_URL,
                SUPABASE_KEY
            );

            resolve(supabaseClient);
        };

        script.onerror = () => {
            reject(new Error("Supabase library load failed."));
        };

        document.head.appendChild(script);
    });
}

window.BytenexAuth = {

    // Get Supabase client
    client: () => loadSupabase(),

    // Login: Admin and Normal Users both allowed
    login: async function(email, password) {
        try {
            const db = await loadSupabase();

            const { data, error } = await db.auth.signInWithPassword({
                email: email.trim().toLowerCase(),
                password: password
            });

            if (error) {
                throw error;
            }

            if (!data.user || !data.session) {
                throw new Error("Login failed. Please try again.");
            }

            return {
                success: true,
                user: data.user
            };

        } catch (error) {
            console.error("Login error:", error);

            return {
                success: false,
                message: error.message || "Login failed."
            };
        }
    },

    // Check whether a valid session exists
    requireLogin: async function() {
        try {
            const db = await loadSupabase();

            const { data, error } = await db.auth.getSession();

            if (error) {
                throw error;
            }

            const user = data.session?.user;

            if (!user) {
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

    // Get current signed-in user
    getUser: async function() {
        const db = await loadSupabase();

        const { data, error } = await db.auth.getUser();

        if (error) {
            throw error;
        }

        return data.user;
    },

    // Get display name of logged-in user
    getDisplayName: async function() {
        const user = await this.getUser();

        if (!user) {
            return "User";
        }

        const metadata = user.user_metadata || {};
        const appMetadata = user.app_metadata || {};

        const fullName =
            metadata.full_name ||
            metadata.name ||
            appMetadata.full_name ||
            appMetadata.name;

        if (typeof fullName === "string" && fullName.trim()) {
            return fullName.trim();
        }

        // Fallback to email username
        return user.email
            ? user.email.split("@")[0]
            : "User";
    },

    // Logout
    logout: async function() {
        const db = await loadSupabase();

        await db.auth.signOut();

        location.replace("login.html");
    }
};
