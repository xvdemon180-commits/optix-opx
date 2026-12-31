import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";

class AppErrorBoundary extends React.Component<
  React.PropsWithChildren,
  { hasError: boolean; message: string }
> {
  state = { hasError: false, message: "" };

  static getDerivedStateFromError(error: unknown) {
    return {
      hasError: true,
      message: error instanceof Error ? error.message : "Unknown application error",
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("OPTIX OPX runtime error:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main style={{ minHeight: "100vh", background: "#080b12", color: "#edf1f8", padding: "48px 24px", fontFamily: "Arial, sans-serif", direction: "rtl" }}>
          <section style={{ maxWidth: 720, margin: "8vh auto", border: "1px solid #344154", borderRadius: 18, padding: 28, background: "#101722" }}>
            <p style={{ color: "#9bc8ff", letterSpacing: 2 }}>OPTIX OPX / RECOVERY</p>
            <h1>واجه التطبيق خطأ أثناء التشغيل</h1>
            <p>لم نعرض صفحة فارغة. ظهر خطأ في واجهة الموقع، وهذه رسالة التشخيص:</p>
            <pre style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere", color: "#ffcf9b", background: "#080b12", padding: 16, borderRadius: 10 }}>{this.state.message}</pre>
            <button onClick={() => window.location.reload()} style={{ padding: "12px 18px", borderRadius: 9, border: 0, cursor: "pointer", background: "#9bc8ff", color: "#08111e", fontWeight: 700 }}>إعادة تحميل الموقع</button>
          </section>
        </main>
      );
    }
    return this.props.children;
  }
}

const rootElement = document.getElementById("root");
if (!rootElement) {
  document.body.innerHTML = "<main style='padding:32px;background:#080b12;color:white;font:16px Arial'>OPTIX OPX: root element is missing.</main>";
} else {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <AppErrorBoundary>
        <App />
      </AppErrorBoundary>
    </React.StrictMode>,
  );
}
