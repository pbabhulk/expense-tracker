let expenses = [];

app.post("/api/expenses", (req, res) => {
  expenses.push(req.body);
  res.json({ success: true });
});

app.get("/api/expenses", (req, res) => {
  res.json(expenses);
});
