import AuthForm from "./AuthForm";
import { login } from "./api";

export default function LoginPage() {
  return (
    <AuthForm
      title="Log in"
      submitLabel="Log in"
      alternateHref="/signup"
      alternateText="Need an account? Sign up"
      onSubmit={login}
    />
  );
}
