"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { UserPlus, Mail, Lock, User, AtSign, ArrowRight, MapPin } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    password: "",
    location: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Registration failed");
        return;
      }

      // Auto-login after registration
      const { signIn } = await import("next-auth/react");
      const result = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      if (result?.error) {
        router.push("/auth/login");
      } else {
        router.push("/feed");
        router.refresh();
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    {
      name: "name",
      label: "Full Name",
      type: "text",
      placeholder: "Your name",
      icon: User,
      required: true,
    },
    {
      name: "username",
      label: "Username",
      type: "text",
      placeholder: "your_vibe_handle",
      icon: AtSign,
      required: true,
    },
    {
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "you@example.com",
      icon: Mail,
      required: true,
    },
    {
      name: "password",
      label: "Password",
      type: "password",
      placeholder: "At least 6 characters",
      icon: Lock,
      required: true,
    },
    {
      name: "location",
      label: "City, Country (optional)",
      type: "text",
      placeholder: "e.g. Tokyo, Japan",
      icon: MapPin,
      required: false,
    },
  ];

  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "var(--space-lg)",
      }}
    >
      <div
        className="glass-card-static page-enter"
        style={{
          width: "100%",
          maxWidth: "420px",
          padding: "var(--space-2xl)",
        }}
      >
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "var(--space-xl)" }}>
          <Link
            href="/"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "var(--space-sm)",
              marginBottom: "var(--space-lg)",
            }}
          >
            <span style={{ fontSize: "var(--text-2xl)" }}>✨</span>
            <span
              className="heading-display text-gradient"
              style={{ fontSize: "var(--text-2xl)" }}
            >
              Vibe
            </span>
          </Link>
          <h1
            className="heading-display"
            style={{
              fontSize: "var(--text-2xl)",
              marginBottom: "var(--space-sm)",
            }}
          >
            Join the Vibe
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "var(--text-sm)" }}>
            Create your account and start sharing your mood with the world
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <div className="flex-col gap-md">
            {fields.map((field) => (
              <div className="input-group" key={field.name}>
                <label htmlFor={field.name} className="input-label">
                  {field.label}
                </label>
                <div style={{ position: "relative" }}>
                  <field.icon
                    size={18}
                    style={{
                      position: "absolute",
                      left: "var(--space-md)",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "var(--text-tertiary)",
                    }}
                  />
                  <input
                    id={field.name}
                    name={field.name}
                    type={field.type}
                    className="input-field"
                    placeholder={field.placeholder}
                    value={formData[field.name as keyof typeof formData]}
                    onChange={handleChange}
                    required={field.required}
                    style={{ paddingLeft: "44px" }}
                  />
                </div>
              </div>
            ))}

            {error && (
              <div
                style={{
                  padding: "var(--space-sm) var(--space-md)",
                  background: "rgba(239, 68, 68, 0.1)",
                  border: "1px solid rgba(239, 68, 68, 0.2)",
                  borderRadius: "var(--radius-md)",
                  color: "#EF4444",
                  fontSize: "var(--text-sm)",
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary btn-lg"
              disabled={loading}
              id="register-submit"
              style={{ width: "100%", marginTop: "var(--space-sm)" }}
            >
              {loading ? (
                "Creating Account..."
              ) : (
                <>
                  <UserPlus size={18} />
                  Create Account
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Footer */}
        <div
          style={{
            textAlign: "center",
            marginTop: "var(--space-xl)",
            fontSize: "var(--text-sm)",
            color: "var(--text-secondary)",
          }}
        >
          Already have an account?{" "}
          <Link
            href="/auth/login"
            className="text-gradient"
            style={{ fontWeight: 600 }}
            id="register-login-link"
          >
            Sign In
          </Link>
        </div>
      </div>
    </main>
  );
}
