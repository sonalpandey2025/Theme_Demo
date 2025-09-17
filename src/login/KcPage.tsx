import Template from "./Template";
import Login from "./pages/login/Login";
import LoginPage from "./pages/login/LoginPage";
import Otp from "./pages/login/Otp";

const KcPage = ({ kcContext }: any) => {
    switch (kcContext.pageId) {
        case "login.ftl":
            return (
                <Template kcContext={kcContext}>
                    <Login kcContext={kcContext} />
                </Template>
            );
        case "login-username.ftl":
            return (
                <LoginPage>
                    <Login kcContext={kcContext}/>
                </LoginPage>
            );
        case "login-otp.ftl":
            return (
                <LoginPage>
                    <Otp kcContext={kcContext} />
                </LoginPage>
            );
        default:
            return (
                <Template kcContext={kcContext}>
                    <div>Unknown page: {kcContext.pageId}</div>
                </Template>
            );
    }
};

export default KcPage;
