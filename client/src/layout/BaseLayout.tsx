import { Box } from "@mui/material";
import { Outlet } from "react-router";

export const BaseLayout = () => (
  <Box
    sx={{
      minHeight: "100vh",
      width: "100vw",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}
  >
    <Outlet />
  </Box>
);
