

/*import { AppBar, Button, Toolbar, Typography, Box } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import EmojiNatureIcon from "@mui/icons-material/EmojiNature";

const Navbar = () => {
  return (
    <AppBar
      position="static"
      sx={{
        background: "linear-gradient(90deg, #ff6f61, #ff9a76, #fff)",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        py: 1,
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <LocalHospitalIcon sx={{ fontSize: 42, color: "#fff" }} />
          <Box>
            <Typography
              variant="h3"
              sx={{
                fontFamily: "'Cinzel Decorative', serif",
                fontWeight: 700,
                letterSpacing: 2,
                background: "linear-gradient(45deg, #fff, #ffe0d6, #ff6f61)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "2px 2px 8px rgba(0,0,0,0.3)",
                display: "flex",
                alignItems: "center",
                gap: 1,
                animation: "glow 3s ease-in-out infinite, shimmer 6s linear infinite",
                backgroundSize: "200% auto",
              }}
            >
              Care Hospital <EmojiNatureIcon sx={{ fontSize: 32, color: "#fff" }} />
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: "1rem",
                fontStyle: "italic",
                color: "rgba(255,255,255,0.95)",
                letterSpacing: 0.8,
                ml: 0.5,
              }}
            >
              Hospital Management System
            </Typography>
          </Box>
        </Box>

        
        <Box sx={{ display: "flex", gap: 1 }}>
          {[
            { label: "Home", path: "/" },
            { label: "Login", path: "/login" },
            { label: "Register", path: "/signup" },
            { label: "Doctors", path: "/doctors" },
            { label: "Patients", path: "/patients" },
            { label: "Appointments", path: "/appointments" },
          ].map((item) => (
            <Link
              key={item.label}
              to={item.path}
              style={{ textDecoration: "none" }}
            >
              <Button
                variant="contained"
                sx={{
                  background: "#fff",
                  color: "#ff6f61",
                  fontWeight: "bold",
                  borderRadius: 2,
                  textTransform: "none",
                  px: 2,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    background: "rgba(255,255,255,0.9)",
                    color: "#ff3b2e",
                    transform: "scale(1.05)",
                  },
                }}
              >
                {item.label}
              </Button>
            </Link>
          ))}
        </Box>
      </Toolbar>

      <style>
        {`
          @keyframes glow {
            0%, 100% { text-shadow: 0 0 8px #ff9a76, 0 0 16px #ff6f61; }
            50% { text-shadow: 0 0 16px #fff, 0 0 24px #ff6f61; }
          }
          @keyframes shimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
          }
        `}
      </style>
    </AppBar>
  );
};

export default Navbar;*/

/*import { AppBar, Button, Toolbar, Typography, Box } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";

// ✅ Import icons for each tab
import HomeIcon from "@mui/icons-material/Home";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import GroupsIcon from "@mui/icons-material/Groups";
import EventIcon from "@mui/icons-material/Event";

import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import EmojiNatureIcon from "@mui/icons-material/EmojiNature";

const Navbar = () => {
  const navItems = [
    { label: "Home", path: "/", icon: <HomeIcon fontSize="small" /> },
    { label: "Login", path: "/login", icon: <LoginIcon fontSize="small" /> },
    { label: "Register", path: "/signup", icon: <PersonAddIcon fontSize="small" /> },
    { label: "Doctors", path: "/doctors", icon: <MedicalServicesIcon fontSize="small" /> },
    { label: "Patients", path: "/patients", icon: <GroupsIcon fontSize="small" /> },
    { label: "Appointments", path: "/appointments", icon: <EventIcon fontSize="small" /> },
  ];

  return (
    <AppBar
      position="static"
      sx={{
        background: "linear-gradient(90deg, #ff6f61, #ff9a76, #fff)",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        py: 1,
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
       
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <LocalHospitalIcon sx={{ fontSize: 42, color: "#fff" }} />
          <Box>
            <Typography
              variant="h3"
              sx={{
                fontFamily: "'Cinzel Decorative', serif",
                fontWeight: 700,
                letterSpacing: 2,
                background: "linear-gradient(45deg, #fff, #ffe0d6, #ff6f61)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "2px 2px 8px rgba(0,0,0,0.3)",
                display: "flex",
                alignItems: "center",
                gap: 1,
                animation: "glow 3s ease-in-out infinite, shimmer 6s linear infinite",
                backgroundSize: "200% auto",
              }}
            >
              Care Hospital <EmojiNatureIcon sx={{ fontSize: 32, color: "#fff" }} />
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: "1rem",
                fontStyle: "italic",
                color: "rgba(255,255,255,0.95)",
                letterSpacing: 0.8,
                ml: 0.5,
              }}
            >
              Hospital Management System
            </Typography>
          </Box>
        </Box>

      
        <Box sx={{ display: "flex", gap: 1 }}>
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              style={{ textDecoration: "none" }}
            >
              <Button
                variant="contained"
                sx={{
                  background: "#fff",
                  color: "#ff6f61",
                  fontWeight: "bold",
                  borderRadius: 2,
                  textTransform: "none",
                  px: 2,
                  display: "flex",
                  alignItems: "center",
                  gap: 0.8,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    background: "rgba(255,255,255,0.9)",
                    color: "#ff3b2e",
                    transform: "scale(1.05)",
                  },
                }}
              >
                {item.icon} {item.label}
              </Button>
            </Link>
          ))}
        </Box>
      </Toolbar>

     
      <style>
        {`
          @keyframes glow {
            0%, 100% { text-shadow: 0 0 8px #ff9a76, 0 0 16px #ff6f61; }
            50% { text-shadow: 0 0 16px #fff, 0 0 24px #ff6f61; }
          }
          @keyframes shimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
          }
        `}
      </style>
    </AppBar>
  );
};

export default Navbar;*/

import { AppBar, Button, Toolbar, Typography, Box } from "@mui/material";
import React from "react";
import { Link } from "react-router-dom";

// ✅ Import icons
import HomeIcon from "@mui/icons-material/Home";
import LoginIcon from "@mui/icons-material/Login";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import GroupsIcon from "@mui/icons-material/Groups";
import EventIcon from "@mui/icons-material/Event";

import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import EmojiNatureIcon from "@mui/icons-material/EmojiNature";

const Navbar = () => {
  const navItems = [
    { label: "Home", path: "/", icon: <HomeIcon fontSize="small" /> },
    { label: "Login", path: "/login", icon: <LoginIcon fontSize="small" /> },
    { label: "Register", path: "/signup", icon: <PersonAddIcon fontSize="small" /> },
    { label: "Doctors", path: "/doctors", icon: <MedicalServicesIcon fontSize="small" /> },
    { label: "Patients", path: "/patients", icon: <GroupsIcon fontSize="small" /> },
    { label: "Appointments", path: "/appointments", icon: <EventIcon fontSize="small" /> },
  ];

  return (
    <AppBar
      position="sticky"
      sx={{
        background: "linear-gradient(90deg, #ff6f61, #ff9a76, #fff)",
        boxShadow:
          "0 10px 25px rgba(0,0,0,0.25), inset 0 -2px 8px rgba(255,255,255,0.3)",
        backdropFilter: "blur(6px)",
        borderBottom: "2px solid rgba(255,255,255,0.3)",
        py: 1.2,
        position: "relative",
        overflow: "hidden",
        "&::after": {
          content: '""',
          position: "absolute",
          bottom: "-15px",
          left: "5%",
          width: "90%",
          height: "25px",
          borderRadius: "50%",
          background: "radial-gradient(ellipse at center, rgba(0,0,0,0.25), transparent)",
          filter: "blur(8px)",
          opacity: 0.8,
        },
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Logo + Title */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
          <LocalHospitalIcon sx={{ fontSize: 42, color: "#fff" }} />
          <Box>
            <Typography
              variant="h3"
              sx={{
                fontFamily: "'Cinzel Decorative', serif",
                fontWeight: 700,
                letterSpacing: 2,
                background: "linear-gradient(45deg, #fff, #ffe0d6, #ff6f61)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textShadow: "2px 2px 12px rgba(255, 105, 97, 0.8)",
                display: "flex",
                alignItems: "center",
                gap: 1,
                animation: "glow 3s ease-in-out infinite, shimmer 6s linear infinite",
                backgroundSize: "200% auto",
              }}
            >
             We Care Hospital <EmojiNatureIcon sx={{ fontSize: 32, color: "#fff" }} />
            </Typography>
            <Typography
              variant="subtitle1"
              sx={{
                fontFamily: "'Poppins', sans-serif",
                fontSize: "1rem",
                fontStyle: "italic",
                color: "rgba(255,255,255,0.95)",
                letterSpacing: 0.8,
                ml: 0.5,
              }}
            >
              Hospital Management System
            </Typography>
          </Box>
        </Box>

        {/* Navigation Links */}
        <Box sx={{ display: "flex", gap: 1.5 }}>
          {navItems.map((item) => (
            <Link
              key={item.label}
              to={item.path}
              style={{ textDecoration: "none" }}
            >
              <Button
                variant="contained"
                sx={{
                  background: "rgba(255,255,255,0.9)",
                  color: "#ff6f61",
                  fontWeight: "bold",
                  borderRadius: "30px",
                  textTransform: "none",
                  px: 2.5,
                  display: "flex",
                  alignItems: "center",
                  gap: 0.8,
                  transition: "all 0.35s ease",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                  "&:hover": {
                    background: "#ff6f61",
                    color: "#fff",
                    transform: "translateY(-3px) scale(1.05)",
                    boxShadow: "0 8px 18px rgba(255,105,97,0.5)",
                  },
                }}
              >
                {item.icon} {item.label}
              </Button>
            </Link>
          ))}
        </Box>
      </Toolbar>

      {/* Animations */}
      <style>
        {`
          @keyframes glow {
            0%, 100% { text-shadow: 0 0 10px #ff9a76, 0 0 20px #ff6f61; }
            50% { text-shadow: 0 0 18px #fff, 0 0 30px #ff6f61; }
          }
          @keyframes shimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
          }
        `}
      </style>
    </AppBar>
  );
};

export default Navbar;
