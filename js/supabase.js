// =========================================================
// SCHOLARTRACK
// Supabase Configuration
// =========================================================

import {
    createClient
} from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";


// =========================================================
// SUPABASE PROJECT
// =========================================================

const SUPABASE_URL =
    "https://yiohnhyxnkhqclskwxri.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_39unQ2epv8mjFw_qijDm5g_B-Hef-eZ";


// =========================================================
// SUPABASE CLIENT
// =========================================================

export const supabase =
    createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY
    );