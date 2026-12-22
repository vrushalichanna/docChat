import AuthForm from "./AuthForm";
import { signup } from "./api";

export default function SignupPage() {
  return (
    <AuthForm
      title="Sign up"
      submitLabel="Create account"
      alternateHref="/login"
      alternateText="Already have an account? Log in"
      onSubmit={signup}
    />
  );
}
