import { Box, Typography, Card, CardContent, Grid } from "@mui/material";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line } from "recharts";

const Insights = () => {
  const { transactions } = useContext(AppContext);

  const categoryMap = {};
  transactions.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] = (categoryMap[t.category] || 0) + t.amount;
    }
  });
  const categoryData = Object.keys(categoryMap).map((key) => ({
    category: key,
    amount: categoryMap[key]
  }));

  
  const monthMap = {};
  transactions.forEach((t) => {
    if (t.type === "expense") {
      const month = t.date.slice(0, 7); 
      monthMap[month] = (monthMap[month] || 0) + t.amount;
    }
  });
  const monthData = Object.keys(monthMap)
    .sort()
    .map((key) => ({
      month: key,
      amount: monthMap[key]
    }));

  return (
    <Box sx={{ mt: 3 }}>
      <Typography variant="h5" mb={2}>Insights</Typography>

      <Grid container spacing={3}>
        
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1" gutterBottom>
                Highest Spending Category
              </Typography>
              <BarChart width={400} height={300} data={categoryData}>
                <XAxis dataKey="category" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="amount" fill="#1976d2" />
              </BarChart>
            </CardContent>
          </Card>
        </Grid>

        
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="subtitle1" gutterBottom>
                Monthly Expense Comparison
              </Typography>
              <LineChart width={400} height={300} data={monthData}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="amount" stroke="#2e7d32" />
              </LineChart>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Insights;