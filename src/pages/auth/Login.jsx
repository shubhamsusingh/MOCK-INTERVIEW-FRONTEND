import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Form, Input, Button, message } from "antd";
import { MailOutlined, LockOutlined } from "@ant-design/icons";
import { useDispatch } from "react-redux";
import { loginSuccess } from "../../store/authSlice";
import { loginRequest } from "../../api/authService";

export default function Login() {
  const [submitting, setSubmitting] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  const onFinish = async (values) => {
    setSubmitting(true);
    try {
      const { token, user } = await loginRequest(values);
      dispatch(loginSuccess({ token, user }));
      message.success(`Welcome back, ${user.name}`);
      navigate(location.state?.from?.pathname || "/", { replace: true });
    } catch (err) {
      message.error(
        err.response?.data?.message || "Couldn't sign you in. Check your details and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="grid min-h-[calc(100vh-4rem)] grid-cols-1 lg:grid-cols-2">
      {/* Brand panel */}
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
            "The interview room shouldn't be the first time you say your answer out loud."
          </p>
          <p className="mt-4 text-sm text-white/50">
            Pick up where you left off — your domains, difficulty and history are saved to
            your account.
          </p>
        </div>
        <p className="font-mono text-xs text-white/30">Free · Local · Always available</p>
      </div>

      {/* Form panel */}
      <div className="flex items-center justify-center px-4 py-12 xs:px-6 sm:px-10">
        <div className="w-full max-w-sm">
          <h1 className="font-display text-2xl font-bold text-[rgb(var(--text-primary))]">
            Log in to mockIQ
          </h1>
          <p className="mt-1.5 text-sm text-[rgb(var(--text-secondary))]">
            New here? This demo signs you in instantly — no real account needed.
          </p>

          <Form layout="vertical" onFinish={onFinish} className="mt-8" requiredMark={false}>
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
              rules={[{ required: true, message: "Enter your password" }]}
            >
              <Input.Password
                size="large"
                prefix={<LockOutlined className="text-[rgb(var(--text-secondary))]" />}
                placeholder="••••••••"
                autoComplete="current-password"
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
              Log in
            </Button>
          </Form>

          <p className="mt-6 text-center text-sm text-[rgb(var(--text-secondary))]">
            Don't have an account?{" "}
            <Link to="/auth/register" className="font-semibold text-spark-700 dark:text-spark">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
