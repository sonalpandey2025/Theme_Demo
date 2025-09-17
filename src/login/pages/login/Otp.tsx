import { Box, Button, Checkbox, Input, Link, Typography, useTheme } from "@mui/material";
import { ChangeEvent, useState } from "react";

type LoginProps = {
    kcContext: any;
};

const Login = ({ kcContext }: LoginProps) => {
    const { url } = kcContext;
    const theme = useTheme();

    const [otp, setOtp] = useState("");
    const [termsAccepted, setTermsAccepted] = useState<boolean>(true);

      const handleTermsChange = (e: ChangeEvent<HTMLInputElement>) => {
    setTermsAccepted(e.target.checked);
  };

    return (
        <Box>
      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
        OTP Verification
      </Typography>
        <form method="post" action={url.loginAction} className="space-y-4">
            <div>
                <label className="block mb-1 text-sm font-medium">OTP</label>
                <Input
                    type="text"
                    name="otp"
                    value={otp}
                    onChange={e => setOtp(e.target.value)}
                    className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
            </div>

                  <Box
        sx={{
          display: "flex",
          alignItems: "flex-start",
          mt: 2,
          flexWrap: "wrap",
        }}
      >
        <Checkbox
          id="terms"
          checked={termsAccepted}
          onChange={handleTermsChange}
          sx={{
            boxShadow: "inset 0 4px 8px rgba(0,0,0,0.15)",
            borderRadius: "4px",
            p: 0,
            mr: 1,
            mt: "2px",
            "& .MuiSvgIcon-root": {
              borderRadius: 1,
              backgroundColor: "white",
              borderColor: "red",
              color: "white",
              boxShadow: "inset 0 2px 4px rgba(0,0,0,0.15)",
            },
            "&.Mui-checked .MuiSvgIcon-root": {
              color: "blue",
            },
          }}
        />
            <Typography
          variant="body2"
          sx={{
            fontSize: "13px",
            color: theme.palette.text.primary,
            lineHeight: 1.5,
            flex: 1,
            minWidth: 0,
          }}
        >
          By signing up, you agree to our{" "}
          <Link href="#" sx={{ color: "#007AFF", textDecoration: "none" }}>
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="#" sx={{ color: "#007AFF", textDecoration: "none" }}>
            Privacy Policy
          </Link>
          .
        </Typography>
      </Box>

      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 2,
          mt: 3,
        }}
      >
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
            Submit
          </Button>
      </Box>
        </form>
        </Box>
    );
};

export default Login;
