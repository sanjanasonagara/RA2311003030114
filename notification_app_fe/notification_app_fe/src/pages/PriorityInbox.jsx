import { useEffect, useState } from "react";
import { fetchNotifications } from "../api/notifications";
import { getPriorityNotifications } from "../utils/priority";
import { Log } from "../utils/log";

export default function PriorityInbox() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Log("frontend", "info", "page", "Priority Inbox page loaded");
    fetchNotifications()
      .then((data) => {
        const top10 = getPriorityNotifications(data, 10);
        setNotifications(top10);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Priority Inbox</h1>
      {notifications.map((n) => (
        <div key={n.ID} style={{ border: "1px solid #ccc", margin: "10px", padding: "10px", borderRadius: "8px" }}>
          <strong>{n.Type}</strong> — {n.Message}
          <p style={{ color: "gray", fontSize: "12px" }}>{n.Timestamp}</p>
        </div>
      ))}
    </div>
  );
}