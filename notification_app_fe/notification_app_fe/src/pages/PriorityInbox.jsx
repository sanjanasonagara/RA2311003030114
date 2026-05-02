import { useEffect, useState } from "react";
import {
  Box, Card, CardContent, Chip, Typography,
  CircularProgress, Container
} from "@mui/material";
import { fetchNotifications } from "../api/notifications";
import { getPriorityNotifications } from "../utils/priority";
import { Log } from "../utils/log";

const typeColors = { Placement: "success", Result: "primary", Event: "warning" };

export default function PriorityInbox() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Log("frontend", "info", "page", "Priority Inbox page loaded");
    fetchNotifications()
      .then((data) => {
        const top10 = getPriorityNotifications(data, 10);
        setNotifications(top10);
        Log("frontend", "info", "component", "Priority notifications rendered");
      })
      .catch((err) => {
        Log("frontend", "error", "page", `Priority Inbox error: ${err.message}`);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" textAlign="center" mb={3}>
        Priority Inbox
      </Typography>

      {loading ? (
        <Box display="flex" justifyContent="center" mt={6}>
          <CircularProgress />
        </Box>
      ) : notifications.length === 0 ? (
        <Typography textAlign="center" color="text.secondary">
          No notifications found.
        </Typography>
      ) : (
       notifications.map((n) => (
  <Card key={n.ID} sx={{ mb: 2, background: "#1e1e2e", color: "white", borderRadius: 3 }}>
    <CardContent>
      <Box display="flex" alignItems="center" gap={1} mb={0.5}>
        <Chip
          label={n.Type}
          color={typeColors[n.Type] || "default"}
          size="small"
          sx={{ fontWeight: "bold" }}
        />
        <Typography variant="body1" sx={{ color: "white" }}>
          {n.Message}
        </Typography>
      </Box>
      <Typography variant="caption" sx={{ color: "gray", pl: 0 }}>
        {n.Timestamp}
      </Typography>
    </CardContent>
  </Card>
))
      )}
    </Container>
  );
}