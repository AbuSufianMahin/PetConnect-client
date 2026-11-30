import axios from "axios";

// The Express server the app reads from. Set NEXT_PUBLIC_API_URL to point at a local one.
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://petconnect-server.vercel.app";

export const axiosPublic = axios.create({ baseURL: API_URL });
