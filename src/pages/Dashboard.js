import { Box, Typography } from "@mui/material";
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import DashboardCards from "../components/DashboardCards";
import Charts from "../components/Charts";
import TransactionTable from "../components/TransactionTable";
import Insights from "../components/Insights";
import RoleSwitcher from "../components/RoleSwitcher";

const Dashboard = () => {
  const [selected, setSelected] = useState("Dashboard");

  return (
    <Box sx={{ display: "flex" }}>
      
      <Sidebar selected={selected} setSelected={setSelected} />

      <Box
        sx={{
          flexGrow: 1,
          ml: "200px", 
          backgroundColor: "#f5f7fa",
          minHeight: "100vh"
        }}
      >
        
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            p: 2,
            backgroundColor: "#fff",
            borderBottom: "1px solid #e0e0e0"
          }}
        >
        
          <Typography variant="h5" fontWeight="bold">
            Finance Dashboard
          </Typography>

          <RoleSwitcher />
        </Box>

        
        <Box sx={{ p: 3 }}>
          
          {selected === "Dashboard" && (
            <>
              
              <DashboardCards />

            
              <Box
                sx={{
                  display: "flex",
                  gap: 3, 
                  mt: 4,
                  flexDirection: { xs: "column", sm: "row" },
                }}
              >
                
                <Box sx={{ flex: 1, minWidth: 350, height: 400 }}>
                  <Charts type="time" />
                </Box>

                <Box sx={{ flex: 1, minWidth: 350, height: 400 }}>
                  <Charts type="category" />
                </Box>
              </Box>
            </>
          )}

          {selected === "Transactions" && <TransactionTable />}

          {selected === "Insights" && <Insights />}

        </Box>
      </Box>
    </Box>
  );
};

export default Dashboard;


