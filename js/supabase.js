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
    "https://rcystqsroxshywipcxnx.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_P7kSmf5gRCKnFLMKxaeZBw_iNgPaS6h";


// =========================================================
// SUPABASE CLIENT
// =========================================================

export const supabase =
    createClient(
        SUPABASE_URL,
        SUPABASE_PUBLISHABLE_KEY
    );