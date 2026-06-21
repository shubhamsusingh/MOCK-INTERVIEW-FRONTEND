import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Form, Input, Button, message } from "antd";
import { UserOutlined, MailOutlined, LockOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../store/authSlice";
import { registerRequest } from "../../api/authService";

export default function Register() {
  const [submitting, setSubmitting] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onFinish = async (values) => {
    setSubmitting(true);
    try {
      const { token, user } = await registerRequest(values);
      dispatch(loginSuccess({ token, user }));
      message.success("Account created — let's get you practicing.");
      navigate("/practice", { replace: true });
    } catch (err) {
      message.error(err.response?.data?.message || "Couldn't create your account. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="grid min-h-[calc(100vh-4rem)] grid-cols-1 lg:grid-cols-2">
      <div className="relative hidden flex-col justify-between overflow-hidden bg-midnight-800 p-12 text-paper lg:flex">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-spark/10 blur-3xl" />
        <Link to="/" className="flex items-center gap-2.5 font-display">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-spark text-sm font-bold text-midnight-900">
            mI
          </span>
          <span className="text-lg font-bold">mockIQ</span>
        </Link>
        <div>
          <p className="font-display text-2xl font-semibold leading-snug">
            Four domains. Three difficulty levels. Zero scheduling.
          </p>
          <p className="mt-4 text-sm text-white/50">
            Create an account to keep a history of every mock interview and track your score
            over time.
          </p>
        </div>
        <p className="font-mono text-xs text-white/30">Free · Local · Always available</p>
      </div>

      <div className="flex items-center justify-center px-4 py-12 xs:px-6 sm:px-10">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-2xl font-bold text-[rgb(var(--text-primary))]">
            Create your account
          </h1>
          <p className="mt-1.5 text-sm text-[rgb(var(--text-secondary))]">
            This demo creates a local session instantly — no real backend required yet.
          </p>

          <Form layout="vertical" onFinish={onFinish} className="mt-8" requiredMark={false}>
            <Form.Item
              label="Full name"
              name="name"
              rules={[{ required: true, message: "Enter your name" }]}
            >
              <Input
                size="large"
                prefix={<UserOutlined className="text-[rgb(var(--text-secondary))]" />}
                placeholder="Aanya Sharma"
                autoComplete="name"
              />
            </Form.Item>
            <Form.Item
              label="Email"
              name="email"
              rules={[
                { required: true, message: "Enter your email" },
                { type: "email", message: "Enter a valid email" },
              ]}
            >
              <Input
                size="large"
                prefix={<MailOutlined className="text-[rgb(var(--text-secondary))]" />}
                placeholder="you@example.com"
                autoComplete="email"
              />
            </Form.Item>
            <Form.Item
              label="Password"
              name="password"
              rules={[
                { required: true, message: "Create a password" },
                { min: 6, message: "At least 6 characters" },
              ]}
            >
              <Input.Password
                size="large"
                prefix={<LockOutlined className="text-[rgb(var(--text-secondary))]" />}
                placeholder="••••••••"
                autoComplete="new-password"
              />
            </Form.Item>

            <Button
              type="primary"
              htmlType="submit"
              size="large"
              loading={submitting}
              block
              className="!mt-2 !h-11 !border-none !bg-spark !font-semibold !text-midnight-900 hover:!bg-spark-400"
            >
              Create account
            </Button>
          </Form>

          <p className="mt-6 text-center text-sm text-[rgb(var(--text-secondary))]">
            Already have an account?{" "}
            <Link to="/auth/login" className="font-semibold text-spark-700 dark:text-spark">
              Log in
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
