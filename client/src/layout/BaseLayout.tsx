import { Box, Button, CircularProgress, Typography } from "@mui/material";
import { Outlet, useNavigate } from "react-router";
import { useUsersContext } from "../users/hooks/useUsersContext";

export const BaseLayout = () => {
  const { user, selectUser, loading } = useUsersContext();
  const navigate = useNavigate();

  const onLogout = () => {
    selectUser(undefined);
    navigate("/users");
  };

  if (loading) return <CircularProgress />;

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#fafafa",
      }}
    >
      {user && (
        <Box sx={{ position: "fixed", top: 0, left: 0, p: 1 }}>
          <Typography>
            {user
              ? `Logged in as ${user.name} / ${user.role}`
              : `Not logged in`}
          </Typography>

          {!user && (
            <Button onClick={() => navigate("/users")}>Select User</Button>
          )}
          {user && (
            <Box>
              <Button onClick={onLogout}>Log out</Button>
              <span>|</span>
              <Button onClick={() => navigate("/expenses")}>Expenses</Button>
            </Box>
          )}
        </Box>
      )}

      <Box sx={{ minWidth: 360 }}>
        <Outlet />
      </Box>
    </Box>
  );
};
