import dotenv from "dotenv";
import path from "node:path";

// Use path.resolve to build the absolute path
dotenv.config({
    path: path.resolve(process.cwd(), "config", ".env"),
    });

// Export variables
export const PORT = process.env.PORT || 5000;
export const Token_refresh_expire = process.env.Token_Refresh_user_secret_key;
export const Token_Access_user_secret_key = process.env.Token_Access_user_secret_key;
