import { Log } from "../utils/log";

const TOKEN = import.meta.env.VITE_API_TOKEN;
console.log(TOKEN);

export const fetchNotifications = async (params = {}) => {
  await Log("frontend", "info", "api", "Fetching notifications");
  try {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(
      `http://20.207.122.201/evaluation-service/notifications?${query}`,
      {
        headers: {
          "Authorization": `Bearer ${TOKEN}`,  
          "Content-Type": "application/json"
        }
      }
    );
    const data = await res.json();
    await Log("frontend", "info", "api", "Notifications fetched successfully");
    return data.notifications;
  } catch (err) {
    await Log("frontend", "error", "api", `Fetch failed: ${err.message}`);
    throw err;
  }
};