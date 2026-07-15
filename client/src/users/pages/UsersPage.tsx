import {
  Avatar,
  Box,
  Chip,
  CircularProgress,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import { Fragment } from "react/jsx-runtime";
import { User } from "../types";
import { useNavigate } from "react-router";
import { useUsersAPI } from "../hooks/useUsersAPI";
import { useUserContext } from "../hooks/useUserContext";

export const UsersPage = () => {
  const navigate = useNavigate();
  const { loading, users } = useUsersAPI();
  const { selectUser } = useUserContext();

  if (loading) return <CircularProgress />;

  const onSelect = (user: User) => {
    selectUser(user);
    navigate("/expenses");
  };

  return (
    <Box>
      <Typography gutterBottom variant="h5" align="center">
        Select user
      </Typography>

      <List sx={{ width: "100%", bgcolor: "background.paper" }}>
        {users.map((user) => (
          <Fragment key={user.id}>
            <ListItem alignItems="flex-start">
              <ListItemButton onClick={() => onSelect(user)}>
                <ListItemAvatar>
                  <Avatar>{user.name[0]}</Avatar>
                </ListItemAvatar>

                <ListItemText
                  primary={<Box>{user.name} </Box>}
                  secondary={
                    <Chip component={"span"} label={user.role} size="small" />
                  }
                />
              </ListItemButton>
            </ListItem>
            <Divider component="li" />
          </Fragment>
        ))}
      </List>
    </Box>
  );
};
