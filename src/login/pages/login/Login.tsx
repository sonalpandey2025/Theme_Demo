import { type ChangeEvent, useState } from "react";
import { FaUser } from "react-icons/fa";
import { Box, Button } from "@mui/material";
import Input from "./Input";

type LoginProps = {
  kcContext: any;
};

const Login = ({ kcContext }: LoginProps) => {
  const { url } = kcContext;

  const [username, setUsername] = useState("");

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setUsername(e.target.value);
  };

  return (
    <form method="post" action={url.loginAction} className="space-y-4">
      <Box>
        <Input
          name="username"
          placeholder="Email ID/Mobile Number"
          icon={<FaUser />}
          value={username}
          onChange={handleInputChange}
        />

        <Box sx={{ margin: "20px 0" }}>
          <Button
            type="submit"
            variant="contained"
            sx={{
              background:
                "linear-gradient(90deg, #005AA9 -6.78%, #002443 265.25%)",
              textTransform: "none",
              width: "100%",
              "&.Mui-disabled": {
                background: "#cccccc !important",
                color: "#666666 !important",
              },
              "&:hover": {
                background:
                  "linear-gradient(90deg, #004b8f -6.78%, #001c35 265.25%)",
              },
            }}
          >
            Login with OTP
          </Button>
        </Box>
      </Box>
    </form>
  );
};

export default Login;
