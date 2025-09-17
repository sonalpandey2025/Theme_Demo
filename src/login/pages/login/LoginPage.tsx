import { Box } from "@mui/material";
import WelhireLogo from "../../../assets/icon/welhireLogo.svg";
import CreateNewAccountImg from "../../../assets/icon/createNewAccount.svg";
import React from "react";

type LoginPageProps = {
  children: React.ReactElement; // optional prop for injection
};


const LoginPage = ({ children }: LoginPageProps) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        width: "100%",
        backgroundColor: "#f5f5f5",
        padding: "18px",
      }}
    >
      <Box
        component="img"
        src={WelhireLogo}
        alt="WeHire Logo"
        sx={{ maxWidth: "180px", mb: 2 }}
      />

      <Box
        sx={{
          display: "flex",
          backgroundColor: "#fff",
          borderRadius: "12px",
          overflow: "hidden",
          width: { xs: "100%", sm: "95%", md: "75%" },
          height: { xs: "auto", md: "80vh" },
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        {/* Left Panel */}
        <Box
          sx={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: { xs: "20px", md: "18px" },
          }}
        >
          <Box
            component="img"
            src={CreateNewAccountImg}
            alt="Illustration"
            sx={{ maxWidth: "100%", height: "auto" }}
          />
        </Box>

        {/* Right Panel */}
        <Box
          sx={{
            flex: 1,
            padding: { xs: "10px 30px", sm: "30px 20px", md: "35px" },
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          {React.cloneElement(children)}
        </Box>
      </Box>
    </Box>
  );
};

export default LoginPage;
