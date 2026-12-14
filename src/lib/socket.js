import { io } from "socket.io-client";

// .env-er API URL theke socket-er URL (shesh er "/api" ta kete)
// "http://localhost:5000/api" -> "http://localhost:5000"
const API_URL = process.env.NEXT_PUBLIC_API_URL || "";
const SOCKET_URL = API_URL.replace(/\/api\/?$/, "").replace(/\/$/, "");

let socket = null;

// ekta-i socket connection puro app-e share hobe
export function getSocket() {
  if (typeof window === "undefined") return null;
  if (!SOCKET_URL) {
    console.error("API URL env variable not set; chat will not connect.");
    return null;
  }
  const token = localStorage.getItem("bearer_token");
  if (!token) return null;

  // onno user login korle purono socket bondho kore notun token-e connect
  if (socket && socket.auth?.token !== token) {
    socket.disconnect();
    socket = null;
  }
  if (!socket) {
    socket = io(SOCKET_URL, { auth: { token } });
  }
  return socket;
}

export function closeSocket() {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
}