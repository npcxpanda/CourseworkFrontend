import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  ListItem,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Typography
} from "@mui/material";
import { Logout as LogoutIcon } from "@mui/icons-material";

const LogoutButton = () => {
  const { setTeacher } = useAuth();
  const navigate = useNavigate();
  const [openDialog, setOpenDialog] = useState(false);

  const handleLogout = async () => {
    try {
      await axios.post("http://localhost:3000/api/teachers/logout", {}, {
        withCredentials: true,
      });

      const sessionData = sessionStorage.getItem("teacher");
      // console.log("Session before logout:", sessionData); // ✅ log session data

      // sessionStorage.removeItem("teacher");
      // setTeacher(null);

      // console.log("Logout Successful");
      // console.log("Session after logout:", sessionData); // ✅ log session data

      console.log("Session before logout:", sessionStorage.getItem("teacher"));

      sessionStorage.removeItem("teacher");
      setTeacher(null);

      console.log("Logout Successful");
      console.log("Session after logout:", sessionStorage.getItem("teacher"));
      
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const handleDialogOpen = () => setOpenDialog(true);
  const handleDialogClose = () => setOpenDialog(false);

  const confirmLogout = () => {
    handleDialogClose();
    handleLogout();
  };

  return (
    <>
      <ListItem button onClick={handleDialogOpen}>
        <ListItemIcon>
          <LogoutIcon />
        </ListItemIcon>
        <ListItemText
          primary="Logout"
          primaryTypographyProps={{ fontWeight: "bold", color: "#a80d15" }}
        />
      </ListItem>

      <Dialog
        open={openDialog}
        onClose={handleDialogClose}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 4,
            background: "linear-gradient(to bottom right, #e3f2fd, #ffffff)",
            p: 3,
          },
        }}
      >
        <DialogTitle>
          <Typography variant="h5" fontWeight="bold" sx={{ color: "#1a237e" }}>
            Confirm Logout
          </Typography>
        </DialogTitle>

        <DialogContent>
          {/* ✅ Avoid nested <p> issue */}
          <DialogContentText component="div">
            <Typography variant="body1" sx={{ fontSize: "1.1rem", color: "#37474f" }}>
              Are you sure you want to logout and return to the login page?
            </Typography>
          </DialogContentText>
        </DialogContent>

        <DialogActions sx={{ justifyContent: "flex-end", px: 3, pb: 2 }}>
          <Button
            onClick={handleDialogClose}
            variant="outlined"
            sx={{
              color: "#1a237e",
              borderColor: "#1a237e",
              fontWeight: "bold",
              textTransform: "none",
              borderRadius: 3,
              px: 3,
            }}
          >
            Cancel
          </Button>
          <Button
            onClick={confirmLogout}
            variant="contained"
            sx={{
              background: "linear-gradient(to right, #ef5350, #d32f2f)",
              color: "white",
              fontWeight: "bold",
              textTransform: "none",
              borderRadius: 3,
              px: 3,
              ml: 2,
              "&:hover": {
                background: "linear-gradient(to right, #e53935, #b71c1c)",
              },
            }}
          >
            Logout
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default LogoutButton;
