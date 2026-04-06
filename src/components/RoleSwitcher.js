import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { FormControl, Select, MenuItem, Box } from "@mui/material";

const RoleSwitcher = () => {
  const { role, setRole } = useContext(AppContext);

  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
     
      <FormControl size="small">
        <Select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <MenuItem value="viewer">Viewer</MenuItem>
          <MenuItem value="admin">Admin</MenuItem>
        </Select>
      </FormControl>
    </Box>
  );
};

export default RoleSwitcher;