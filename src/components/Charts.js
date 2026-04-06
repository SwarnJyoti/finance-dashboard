import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { Box, Typography } from "@mui/material";

const COLORS = ["#1976d2", "#2e7d32", "#ed6c02", "#d32f2f"]; 

const Charts = ({ type }) => {
  const { transactions } = useContext(AppContext);

  if (type === "time") {
    const sorted = [...transactions].sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );

    let balance = 0;
    const lineData = sorted.map((t) => {
      balance += t.type === "income" ? t.amount : -t.amount;
      return { date: t.date, balance };
    });

    const maxBalance = Math.max(...lineData.map((d) => d.balance));

    return (
      <Box sx={{ width: "100%", height: "100%" }}>
        <Typography variant="h6" mb={1}>
          Balance Trend
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={lineData}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="balance"
              stroke="#1976d2"
              strokeWidth={3}
              dot={(props) => {
                const color =
                  props.value === maxBalance ? "#2e7d32" : "#ed6c02";
                return <circle cx={props.cx} cy={props.cy} r={5} fill={color} />;
              }}
              activeDot={{ r: 8, fill: "#d32f2f" }}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    );
  }

  if (type === "category") {
    const categoryMap = {};
    transactions.forEach((t) => {
      if (t.type === "expense") {
        categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
      }
    });

    const pieData = Object.keys(categoryMap).map((key) => ({
      name: key,
      value: categoryMap[key],
    }));

    return (
      <Box sx={{ width: "100%", height: "100%" }}>
        <Typography variant="h6" mb={1}>
          Spending Breakdown
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
              label
            >
              {pieData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Legend />
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </Box>
    );
  }

  return null;
};

export default Charts;