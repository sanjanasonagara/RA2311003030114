import { useEffect, useState } from "react";
import {
  Box, Card, CardContent, Chip, Typography, CircularProgress,
  Container, ToggleButton, ToggleButtonGroup, Button, Pagination
} from "@mui/material";
import { fetchNotifications } from "../api/notifications";
import { Log } from "../utils/log";

const TYPES = ["All", "Placement", "Result", "Event"];
const typeColors = { Placement: "success", Result: "primary", Event: "warning" };
const LIMIT = 5;

export default function AllNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [seenIds, setSeenIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("seenIds") || "[]");
    } catch { return []; }
  });

  useEffect(() => {
    Log("frontend", "info", "page", "All Notifications page loaded");
  }, []);

  useEffect(() => {
    loadNotifications();
  }, [filter, page]);

  const loadNotifications = async () => {
    setLoading(true);
    try {
      const params = { limit: LIMIT, page };
      if (filter !== "All") params.notification_type = filter;

      const data = await fetchNotifications(params);
      setNotifications(data || []);

      const newIds = (data || []).map((n) => n.ID);
      const updated = [...new Set([...seenIds, ...newIds])];
      setSeenIds(updated);
      localStorage.setItem("seenIds", JSON.stringify(updated));

      Log("frontend", "info", "page", `Page ${page}, filter: ${filter}`);
    } catch (err) {
      Log("frontend", "error", "page", `Load failed: ${err.message}`);
    }
    setLoading(false);
  };

  const handleFilter = (_, newFilter) => {
    if (!newFilter) return;
    Log("frontend", "info", "component", `Filter changed to ${newFilter}`);
    setFilter(newFilter);
    setPage(1);
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" textAlign="center" mb={3}>
        All Notifications
      </Typography>

      {/* Filter Buttons */}
      <Box display="flex" justifyContent="center" mb={3}>
        <ToggleButtonGroup
          value={filter}
          exclusive
          onChange={handleFilter}
          sx={{ flexWrap: "wrap", gap: 1 }}
        >
          {TYPES.map((type) => (
            <ToggleButton
              key={type}
              value={type}
              sx={{
                color: "white",
                borderColor: "#444",
                "&.Mui-selected": { background: "#6c63ff", color: "white" }
              }}
            >
              {type}
            </ToggleButton>
          ))}
        </ToggleButtonGroup>
      </Box>

      {/* List */}
      {loading ? (
        <Box display="flex" justifyContent="center" mt={6}>
          <CircularProgress />
        </Box>
      ) : notifications.length === 0 ? (
        <Typography textAlign="center" color="text.secondary">
          No notifications found.
        </Typography>
      ) : (
       notifications.map((n) => {
  const isNew = !seenIds.includes(n.ID);
  return (
    <Card
      key={n.ID}
      sx={{
        mb: 2,
        background: isNew ? "#1e1b3a" : "#1e1e2e",
        color: "white",
        borderRadius: 3,
        border: isNew ? "1px solid #6c63ff" : "1px solid #333"
      }}
    >
      <CardContent>
        <Box display="flex" alignItems="center" gap={1} mb={0.5} flexWrap="wrap">
          <Chip
            label={n.Type}
            color={typeColors[n.Type] || "default"}
            size="small"
            sx={{ fontWeight: "bold" }}
          />
          <Typography variant="body1" sx={{ color: "white" }}>
            {n.Message}
          </Typography>
          {isNew && (
            <Chip
              label="NEW"
              size="small"
              sx={{ background: "#6c63ff", color: "white", fontWeight: "bold" }}
            />
          )}
        </Box>
        <Typography variant="caption" sx={{ color: "gray" }}>
          {n.Timestamp}
        </Typography>
      </CardContent>
    </Card>
  );
})
      )}

      {/* Pagination */}
      <Box display="flex" justifyContent="center" mt={3}>
        <Button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          sx={{ mr: 2, color: "white" }}
        >
          Previous
        </Button>
        <Typography sx={{ pt: 1, color: "gray" }}>Page {page}</Typography>
        <Button
          disabled={notifications.length < LIMIT}
          onClick={() => setPage((p) => p + 1)}
          sx={{ ml: 2, color: "white" }}
        >
          Next
        </Button>
      </Box>
    </Container>
  );
}