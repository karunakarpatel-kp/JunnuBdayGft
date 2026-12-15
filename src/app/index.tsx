import { Redirect } from "expo-router";

const RootIndex = () => {
  const redirectToLogin = Redirect({ href: "/Login" });
  return redirectToLogin;
};

export default RootIndex;
