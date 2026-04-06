import { useState, useContext } from "react";
import { AppContext } from "../context/AppContext";
import {
  Button,
  TextField,
  MenuItem,
  Box
} from "@mui/material";

const AddTransaction = () => {
  const { addTransaction, role } = useContext(AppContext);

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense"
  });

  if (role !== "admin") return null;

  const handleSubmit = () => {
    if (!form.date || !form.amount) return;

    addTransaction({
      ...form,
      amount: Number(form.amount)
    });

    setForm({ date: "", amount: "", category: "", type: "expense" });
  };

  return (
    <Box sx={{ mt: 3 }}>
      <TextField
        label="Date"
        type="date"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
        InputLabelProps={{ shrink: true }}
        sx={{ mr: 1 }}
      />

      <TextField
        label="Amount"
        type="number"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
        sx={{ mr: 1 }}
      />

      <TextField
        label="Category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
        sx={{ mr: 1 }}
      />

      <TextField
        select
        label="Type"
        value={form.type}
        onChange={(e) => setForm({ ...form, type: e.target.value })}
        sx={{ mr: 1 }}
      >
        <MenuItem value="income">Income</MenuItem>
        <MenuItem value="expense">Expense</MenuItem>
      </TextField>

      <Button variant="contained" onClick={handleSubmit}>
        Add
      </Button>
    </Box>
  );
};

export default AddTransaction;