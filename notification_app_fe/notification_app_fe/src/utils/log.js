export const Log = async (stack, level, packageName, message) => {
  try {
    const response = await fetch("http://20.207.122.201/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${import.meta.env.VITE_API_TOKEN}` 
      },
      body: JSON.stringify({
        stack,
        level,
        package: packageName,
        message
      })
    });
    const data = await response.json();
    console.log("Log Success:", data);
  } catch (err) {
    console.error("Logging failed:", err);
  }
};