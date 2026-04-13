import { u as useLang, a as useNavigate, i as useSearch, r as reactExports, j as jsxRuntimeExports, m as motion, B as Button, _ as __vitePreload, g as ue } from "./index-BR65HT2b.js";
import { c as useVerifyOtp, d as useResendOtp } from "./api-DpimAz4e.js";
const OTP_LENGTH = 6;
const RESEND_COOLDOWN = 60;
function OtpPage() {
  const { t } = useLang();
  const navigate = useNavigate();
  const search = useSearch({ strict: false });
  const orderRef = search.ref ?? "";
  const [digits, setDigits] = reactExports.useState(Array(OTP_LENGTH).fill(""));
  const [errorMsg, setErrorMsg] = reactExports.useState("");
  const [shake, setShake] = reactExports.useState(false);
  const [cooldown, setCooldown] = reactExports.useState(RESEND_COOLDOWN);
  const inputRefs = reactExports.useRef([]);
  const verifyOtp = useVerifyOtp();
  const resendOtp = useResendOtp();
  reactExports.useEffect(() => {
    var _a;
    (_a = inputRefs.current[0]) == null ? void 0 : _a.focus();
  }, []);
  reactExports.useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(
      () => setCooldown((c) => Math.max(0, c - 1)),
      1e3
    );
    return () => clearInterval(timer);
  }, [cooldown]);
  const otpString = digits.join("");
  const handleChange = (index, value) => {
    var _a;
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...digits];
    next[index] = digit;
    setDigits(next);
    setErrorMsg("");
    if (digit && index < OTP_LENGTH - 1) {
      (_a = inputRefs.current[index + 1]) == null ? void 0 : _a.focus();
    }
  };
  const handleKeyDown = (index, e) => {
    var _a;
    if (e.key === "Backspace") {
      if (digits[index]) {
        const next = [...digits];
        next[index] = "";
        setDigits(next);
      } else if (index > 0) {
        (_a = inputRefs.current[index - 1]) == null ? void 0 : _a.focus();
        const next = [...digits];
        next[index - 1] = "";
        setDigits(next);
      }
    }
  };
  const handlePaste = (e) => {
    var _a;
    e.preventDefault();
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
    if (!text) return;
    const next = Array(OTP_LENGTH).fill("");
    for (let i = 0; i < text.length; i++) next[i] = text[i];
    setDigits(next);
    const focusIdx = Math.min(text.length, OTP_LENGTH - 1);
    (_a = inputRefs.current[focusIdx]) == null ? void 0 : _a.focus();
  };
  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 600);
  };
  const handleVerify = async () => {
    if (otpString.length < OTP_LENGTH) return;
    setErrorMsg("");
    try {
      const result = await verifyOtp.mutateAsync({ orderRef, otp: otpString });
      if (!result.ok) {
        setErrorMsg(result.error ?? t("errors.otpInvalid"));
        triggerShake();
        return;
      }
      __vitePreload(async () => {
        const { default: confetti } = await import("./confetti.module-BsIOdoCG.js");
        return { default: confetti };
      }, true ? [] : void 0).then(({ default: confetti }) => {
        confetti({ particleCount: 150, spread: 80, origin: { y: 0.6 } });
      });
      navigate({ to: "/track", search: { ref: orderRef } });
    } catch {
      setErrorMsg(t("errors.networkError"));
      triggerShake();
    }
  };
  const handleResend = async () => {
    if (cooldown > 0) return;
    try {
      const result = await resendOtp.mutateAsync({ orderRef });
      if (!result.ok) {
        ue.error(result.error ?? t("errors.networkError"));
        return;
      }
      setCooldown(RESEND_COOLDOWN);
      ue.success("OTP sent again!");
    } catch {
      ue.error(t("errors.networkError"));
    }
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex flex-1 items-center justify-center px-4 py-12", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 24 },
      animate: { opacity: 1, y: 0 },
      className: "w-full max-w-sm glassmorphic rounded-2xl border border-white/10 p-8 space-y-8",
      "data-ocid": "otp-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-2xl bg-[#7C6FE9]/20 border border-[#7C6FE9]/30 flex items-center justify-center mx-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-3xl", children: "✉️" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-xl text-foreground", children: t("otp.title") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground font-body", children: t("otp.subtitle") }),
          orderRef && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-[#7C6FE9] font-mono font-medium", children: orderRef })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.div,
          {
            animate: shake ? { x: [-8, 8, -6, 6, -4, 4, 0] } : {},
            transition: { duration: 0.5 },
            className: "flex gap-2 justify-center",
            "data-ocid": "otp-inputs",
            children: digits.map((digit, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: (el) => {
                  inputRefs.current[i] = el;
                },
                type: "text",
                inputMode: "numeric",
                maxLength: 1,
                value: digit,
                onChange: (e) => handleChange(i, e.target.value),
                onKeyDown: (e) => handleKeyDown(i, e),
                onPaste: handlePaste,
                className: `w-11 text-center font-display font-bold text-lg rounded-xl border bg-transparent transition-smooth outline-none focus:ring-2 ${digit ? "border-[#7C6FE9] text-[#7C6FE9] bg-[#7C6FE9]/10" : "border-white/20 text-foreground"} focus:border-[#7C6FE9] focus:bg-[#7C6FE9]/10 focus:ring-[#7C6FE9]/20`,
                style: { height: "3.25rem" },
                "data-ocid": `otp-digit-${i}`
              },
              i
            ))
          }
        ),
        errorMsg && /* @__PURE__ */ jsxRuntimeExports.jsx(
          motion.p,
          {
            initial: { opacity: 0 },
            animate: { opacity: 1 },
            className: "text-xs text-destructive text-center font-body -mt-4",
            "data-ocid": "otp-error",
            children: errorMsg
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            onClick: handleVerify,
            disabled: otpString.length < OTP_LENGTH || verifyOtp.isPending,
            className: "w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-display font-semibold transition-smooth",
            "data-ocid": "verify-otp-btn",
            children: verifyOtp.isPending ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin mr-2" }),
              t("otp.verifying")
            ] }) : t("otp.verify")
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "text-center space-y-2", "data-ocid": "resend-section", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground font-body", children: t("otp.checkEmail") }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: handleResend,
              disabled: cooldown > 0 || resendOtp.isPending,
              className: `text-sm font-semibold font-body transition-smooth ${cooldown > 0 ? "text-muted-foreground cursor-not-allowed" : "text-[#7C6FE9] hover:text-[#7C6FE9]/80 underline-offset-4 hover:underline"}`,
              "data-ocid": "resend-otp-btn",
              children: cooldown > 0 ? `${t("otp.resendIn")} ${cooldown} ${t("otp.seconds")}` : resendOtp.isPending ? "Sending..." : t("otp.resend")
            }
          )
        ] })
      ]
    }
  ) });
}
export {
  OtpPage as default
};
