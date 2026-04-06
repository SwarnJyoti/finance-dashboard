import { Drawer, List, ListItem, ListItemButton, ListItemText } from "@mui/material";

const Sidebar = ({ selected, setSelected }) => {
  const menu = ["Dashboard", "Transactions", "Insights"];

  return (
    <Drawer variant="permanent" anchor="left">
      <List sx={{ width: 200 }}>
        {menu.map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemButton
              selected={selected === item}
              onClick={() => setSelected(item)}
            >
              <ListItemText primary={item} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default Sidebar;