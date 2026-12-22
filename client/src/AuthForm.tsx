import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

type AuthFormProps = {
  title: string;
  submitLabel: string;
  alternateHref: string;
  alternateText: string;
  onSubmit: (email: string, password: string) => Promise<unknown>;
};

export default function AuthForm({
  title,
  submitLabel,
  alternateHref,
  alternateText,
  onSubmit,
}: AuthFormProps) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setPending(true);
    try {
      await onSubmit(email, password);
      navigate("/");
    } catch (caught: unknown) {
      setError(caught instanceof Error ? caught.message : "Something went wrong");
    } finally {
      setPending(false);
    }
  }

  return (
    <main>
      <h1>{title}</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Email
          <input
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            autoComplete={title === "Sign up" ? "new-password" : "current-password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={8}
            required
          />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit" disabled={pending}>
          {pending ? "Please wait..." : submitLabel}
        </button>
      </form>
      <p className="alternate">
        <Link to={alternateHref}>{alternateText}</Link>
      </p>
    </main>
  );
}
