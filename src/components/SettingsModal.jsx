import { useState, useEffect } from "react";
import { Modal, Form, Select, Input, Button, Alert, message, Divider } from "antd";
import { SettingOutlined, LinkOutlined, SafetyCertificateOutlined, CheckCircleFilled, CloseCircleFilled } from "@ant-design/icons";
import { getLlmSettings, saveLlmSettings, testLlmConnection } from "../api/llmService";

export default function SettingsModal({ open, onClose }) {
  const [form] = Form.useForm();
  const [provider, setProvider] = useState("mock");
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null); // { success: boolean, message: string }

  // Load settings on open
  useEffect(() => {
    if (open) {
      const current = getLlmSettings();
      form.setFieldsValue(current);
      setProvider(current.provider);
      setTestResult(null);
    }
  }, [open, form]);

  const handleProviderChange = (val) => {
    setProvider(val);
    setTestResult(null);
  };

  const handleTest = async () => {
    try {
      const values = await form.validateFields();
      setTesting(true);
      setTestResult(null);
      await testLlmConnection(values);
      setTestResult({ success: true, message: "Connection successful! The API is working correctly." });
      message.success("Connection test passed!");
    } catch (err) {
      console.error(err);
      setTestResult({
        success: false,
        message: err.message || "Failed to validate fields or connect to the API."
      });
      message.error("Connection test failed.");
    } finally {
      setTesting(false);
    }
  };

  const handleSave = async () => {
    try {
      const values = await form.validateFields();
      saveLlmSettings(values);
      message.success("AI Settings saved successfully!");
      onClose();
    } catch (err) {
      message.error("Please resolve validation errors first.");
    }
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      title={
        <span className="flex items-center gap-2 font-display text-lg font-bold text-[rgb(var(--text-primary))]">
          <SettingOutlined className="text-spark" /> AI Practice Settings
        </span>
      }
      footer={[
        <Button key="cancel" onClick={onClose} className="rounded-full">
          Cancel
        </Button>,
        <Button
          key="test"
          type="default"
          onClick={handleTest}
          loading={testing}
          className="rounded-full border-spark hover:border-spark-400 hover:text-spark"
        >
          Test Connection
        </Button>,
        <Button
          key="save"
          type="primary"
          onClick={handleSave}
          className="rounded-full bg-spark text-midnight-900 hover:bg-spark-400 border-none"
        >
          Save Settings
        </Button>,
      ]}
      width={520}
      className="dark:bg-midnight-900"
    >
      <p className="text-sm text-[rgb(var(--text-secondary))] mb-6 mt-1">
        Configure how questions are generated and evaluated. Connect directly to Gemini or Llama 3 to practice with fresh, custom questions every session.
      </p>

      <Form form={form} layout="vertical" initialValues={getLlmSettings()} requiredMark={false}>
        <Form.Item label="API Provider" name="provider" className="mb-4">
          <Select onChange={handleProviderChange} size="large" className="w-full">
            <Select.Option value="mock">Offline / Mock Data (Local fallback)</Select.Option>
            <Select.Option value="gemini">Gemini API (Recommended - Free Tier available)</Select.Option>
            <Select.Option value="groq">Groq Console (Llama 3 - High speed)</Select.Option>
            <Select.Option value="ollama">Ollama (Llama 3 - Local / Offline LLM)</Select.Option>
          </Select>
        </Form.Item>

        {provider === "gemini" && (
          <div className="animate-fade-up">
            <Form.Item
              label="Gemini API Key"
              name="geminiKey"
              rules={[{ required: true, message: "API Key is required to call Gemini" }]}
              className="mb-4"
            >
              <Input.Password
                placeholder="AIzaSy..."
                size="large"
                prefix={<SafetyCertificateOutlined className="text-[rgb(var(--text-secondary))]" />}
              />
            </Form.Item>

            <Form.Item label="Gemini Model" name="geminiModel" className="mb-4">
              <Select size="large">
                <Select.Option value="gemini-1.5-flash">gemini-1.5-flash (Fast & recommended)</Select.Option>
                <Select.Option value="gemini-2.0-flash">gemini-2.0-flash (Newer flash model)</Select.Option>
                <Select.Option value="gemini-2.5-flash">gemini-2.5-flash (Latest flash model)</Select.Option>
                <Select.Option value="gemini-1.5-pro">gemini-1.5-pro (Higher intelligence)</Select.Option>
              </Select>
            </Form.Item>

            <div className="mb-5 flex items-center gap-1 text-xs text-[rgb(var(--text-secondary))]">
              <LinkOutlined />
              <span>Get a free API key from the </span>
              <a
                href="https://aistudio.google.com/"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-spark-750 dark:text-spark hover:underline"
              >
                Google AI Studio Console
              </a>
            </div>
          </div>
        )}

        {provider === "groq" && (
          <div className="animate-fade-up">
            <Form.Item
              label="Groq API Key"
              name="groqKey"
              rules={[{ required: true, message: "API Key is required to call Groq" }]}
              className="mb-4"
            >
              <Input.Password
                placeholder="gsk_..."
                size="large"
                prefix={<SafetyCertificateOutlined className="text-[rgb(var(--text-secondary))]" />}
              />
            </Form.Item>

            <Form.Item label="Groq Model" name="groqModel" className="mb-4">
              <Select size="large">
                <Select.Option value="llama-3.3-70b-versatile">llama-3.3-70b-versatile (Smartest Llama 3)</Select.Option>
                <Select.Option value="llama3-8b-8192">llama3-8b-8192 (Fast Llama 3)</Select.Option>
                <Select.Option value="llama-3.1-8b-instant">llama-3.1-8b-instant (Fastest Llama 3)</Select.Option>
              </Select>
            </Form.Item>

            <div className="mb-5 flex items-center gap-1 text-xs text-[rgb(var(--text-secondary))]">
              <LinkOutlined />
              <span>Get a free/low-cost API key from the </span>
              <a
                href="https://console.groq.com/"
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-spark-750 dark:text-spark hover:underline"
              >
                Groq Console
              </a>
            </div>
          </div>
        )}

        {provider === "ollama" && (
          <div className="animate-fade-up">
            <Form.Item
              label="Ollama Server URL"
              name="ollamaUrl"
              rules={[{ required: true, message: "Ollama URL is required" }]}
              className="mb-4"
            >
              <Input placeholder="http://localhost:11434" size="large" />
            </Form.Item>

            <Form.Item
              label="Ollama Model Name"
              name="ollamaModel"
              rules={[{ required: true, message: "Model name is required" }]}
              className="mb-4"
            >
              <Input placeholder="llama3" size="large" />
            </Form.Item>

            <div className="mb-5 text-xs text-[rgb(var(--text-secondary))]">
              Ensure Ollama is running locally and CORS is enabled so the browser can make requests. Run Ollama with:
              <code className="block mt-1 bg-black/10 dark:bg-white/15 p-1 rounded font-mono select-all">
                OLLAMA_ORIGINS="*" ollama serve
              </code>
            </div>
          </div>
        )}

        {provider === "mock" && (
          <Alert
            title="Offline Mode"
            description="Using local pre-configured questions and static scoring response. No internet connection or API keys are required."
            type="info"
            showIcon
            className="mb-4"
          />
        )}

        {testResult && (
          <Alert
            className="mb-4 animate-fade-up"
            type={testResult.success ? "success" : "error"}
            showIcon
            icon={testResult.success ? <CheckCircleFilled /> : <CloseCircleFilled />}
            title={testResult.success ? "Success" : "Connection Failed"}
            description={testResult.message}
          />
        )}
      </Form>
    </Modal>
  );
}
