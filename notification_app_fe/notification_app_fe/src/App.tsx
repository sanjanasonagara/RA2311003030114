import { useState } from "react";
import PriorityInbox from "./pages/PriorityInbox";
import AllNotifications from "./pages/AllNotifications";

function App() {
  const [page, setPage] = useState("priority");

  return (
    <div style={{ minHeight: "100vh", background: "#121212", color: "white" }}>
      <nav style={{
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "12px 24px",
        background: "#1a1a2e",
        borderBottom: "1px solid #333",
        position: "sticky",
        top: 0,
        zIndex: 100
      }}>
        <span style={{ fontWeight: "bold", fontSize: "18px", marginRight: "auto" }}>
          📬 Campus Notifications
        </span>
        <button
          onClick={() => setPage("priority")}
          style={{
            padding: "8px 20px",
            borderRadius: "8px",
            border: "none",
            background: page === "priority" ? "#6c63ff" : "#333",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "14px"
          }}
        >
          Priority Inbox
        </button>
        <button
          onClick={() => setPage("all")}
          style={{
            padding: "8px 20px",
            borderRadius: "8px",
            border: "none",
            background: page === "all" ? "#6c63ff" : "#333",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold",
            fontSize: "14px"
          }}
        >
          All Notifications
        </button>
      </nav>

      {page === "priority" ? <PriorityInbox /> : <AllNotifications />}
    </div>
  );
}

export default App;