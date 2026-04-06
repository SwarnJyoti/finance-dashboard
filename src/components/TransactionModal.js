import { useState, useEffect, useContext } from "react";
import { AppContext } from "../context/AppContext";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  Button,
  MenuItem,
  DialogActions
} from "@mui/material";

const TransactionModal = ({ open, handleClose, editData }) => {
  const { addTransaction, updateTransaction } = useContext(AppContext);

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense"
  });

  useEffect(() => {
    if (editData) {
      setForm(editData);
    } else {
      setForm({ date: "", amount: "", category: "", type: "expense" });
    }
  }, [editData]);

  const handleSubmit = () => {
    if (!form.date || !form.amount) return;

    if (editData) {
      updateTransaction(form);
    } else {
      addTransaction({
        ...form,
        amount: Number(form.amount)
      });
    }

    handleClose();
  };

  return (
    <Dialog open={open} onClose={handleClose}>
      <DialogTitle>{editData ? "Edit" : "Add"} Transaction</DialogTitle>

      <DialogContent>
        <TextField
          label="Date"
          type="date"
          fullWidth
          margin="dense"
          InputLabelProps={{ shrink: true }}
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />

        <TextField
          label="Amount"
          type="number"
          fullWidth
          margin="dense"
          value={form.amount}
          onChange={(e) => setForm({ ...form, amount: e.target.value })}
        />

        <TextField
          label="Category"
          fullWidth
          margin="dense"
          value={form.category}
          onChange={(e) => setForm({ ...form, category: e.target.value })}
        />

        <TextField
          select
          label="Type"
          fullWidth
          margin="dense"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <MenuItem value="income">Income</MenuItem>
          <MenuItem value="expense">Expense</MenuItem>
        </TextField>
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit}>
          {editData ? "Update" : "Add"}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TransactionModal;