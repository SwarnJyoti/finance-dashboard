import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { Card, Typography, Box } from "@mui/material";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";

const DashboardCards = () => {
  const { transactions } = useContext(AppContext);

  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = income - expense;

  const cards = [
    {
      title: "Balance",
      value: balance,
      icon: <AccountBalanceWalletIcon fontSize="large" />,
      color: "#1976d2"
    },
    {
      title: "Income",
      value: income,
      icon: <TrendingUpIcon fontSize="large" />,
      color: "#2e7d32"
    },
    {
      title: "Expense",
      value: expense,
      icon: <TrendingDownIcon fontSize="large" />,
      color: "#d32f2f"
    }
  ];

  return (
    <Box
      sx={{
        display: "flex",
        gap: 3, 
        mt: 2
      }}
    >
      {cards.map((card, index) => (
        <Card
          key={index}
          sx={{
            flex: 1, 
            minWidth: 0, 
            height: 180,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: 3,
            borderRadius: 3,
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            transition: "0.3s",
            "&:hover": {
              transform: "translateY(-5px)",
              boxShadow: "0 8px 20px rgba(0,0,0,0.15)"
            },
            backgroundColor: "#fff"
          }}
        >
          <Box>
            <Typography variant="body2" color="text.secondary">
              {card.title}
            </Typography>
            <Typography variant="h4" fontWeight="bold" sx={{ color: card.color }}>
              ₹{card.value}
            </Typography>
          </Box>

          <Box
            sx={{
              backgroundColor: card.color + "20",
              color: card.color,
              p: 2,
              borderRadius: 3,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "2rem"
            }}
          >
            {card.icon}
          </Box>
        </Card>
      ))}
    </Box>
  );
};

export default DashboardCards;