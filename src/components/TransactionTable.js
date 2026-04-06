import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import {
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  TextField,
  Paper,
  Typography,
  Button,
  Box
} from "@mui/material";
import TransactionModal from "./TransactionModal";

const TransactionTable = () => {
  const { transactions, filter, setFilter, role } = useContext(AppContext);

  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState(null);

  const filtered = transactions.filter((t) =>
    t.category.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <Paper sx={{ p: 2, mt: 3 }}>
      <Typography variant="h6" mb={2}>
        Transactions
      </Typography>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
          flexWrap: "wrap",
          gap: 2
        }}
      >
        <TextField
          placeholder="Search..."
          size="small"
          sx={{ width: "250px" }}
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        />

        {role === "admin" && (
          <Button
            variant="contained"
            size="small"
            onClick={() => {
              setEditData(null); // for Add
              setOpen(true);
            }}
          >
            Add
          </Button>
        )}
      </Box>

      
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Date</TableCell>
            <TableCell>Amount</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Type</TableCell>
            {role === "admin" && <TableCell>Actions</TableCell>}
          </TableRow>
        </TableHead>

        <TableBody>
          {filtered.length === 0 ? (
            <TableRow>
              <TableCell colSpan={5} align="center">
                No transactions found
              </TableCell>
            </TableRow>
          ) : (
            filtered.map((t) => (
              <TableRow key={t.id}>
                <TableCell>{t.date}</TableCell>

                <TableCell>₹{t.amount}</TableCell>

                <TableCell>{t.category}</TableCell>

                <TableCell
                  sx={{
                    color: t.type === "income" ? "green" : "red",
                    fontWeight: "bold"
                  }}
                >
                  {t.type}
                </TableCell>

                {role === "admin" && (
                  <TableCell>
                    <Button
                      size="small"
                      onClick={() => {
                        setEditData(t); // edit mode
                        setOpen(true);
                      }}
                    >
                      Edit
                    </Button>
                  </TableCell>
                )}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>

      
      <TransactionModal
        open={open}
        handleClose={() => {
          setOpen(false);
          setEditData(null);
        }}
        editData={editData}
      />
    </Paper>
  );
};

export default TransactionTable;