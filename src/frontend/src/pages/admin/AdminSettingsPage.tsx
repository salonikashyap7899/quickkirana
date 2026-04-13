import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  Bell,
  Bot,
  CreditCard,
  Globe,
  LogOut,
  Mail,
  Shield,
  Store,
} from "lucide-react";
import { useAdminStore } from "../../store/adminStore";
import { useLang } from "../../store/langStore";

// ─── Section card ──────────────────────────────────────────────────────────────
function SettingsSection({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card-clean p-5">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="w-4 h-4 text-primary" />
        </div>
        <h2 className="font-display font-black text-base text-foreground">
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}

// ─── Integration row ──────────────────────────────────────────────────────────
function IntegrationRow({
  icon: Icon,
  name,
  description,
  status,
}: {
  icon: React.ElementType;
  name: string;
  description: string;
  status: "connected" | "disabled" | "optional";
}) {
  const dotColor =
    status === "connected"
      ? "bg-green-500"
      : status === "optional"
        ? "bg-yellow-400"
        : "bg-muted-foreground";
  const label =
    status === "connected"
      ? "Connected"
      : status === "optional"
        ? "Optional"
        : "Disabled";

  return (
    <div className="flex items-center gap-3 py-3">
      <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
        <Icon className="w-4.5 h-4.5 text-foreground" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-foreground">{name}</p>
        <p className="text-xs text-muted-foreground truncate">{description}</p>
      </div>
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <div className={`w-2 h-2 rounded-full ${dotColor}`} />
        <span className="text-xs font-semibold text-muted-foreground">
          {label}
        </span>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function AdminSettingsPage() {
  const { t } = useLang();
  const { isLoggedIn, adminEmail, logout } = useAdminStore();

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 text-center">
        <p className="font-bold text-foreground mb-3">
          {t("admin.loginRequired")}
        </p>
        <Link to="/admin">
          <Button className="bg-primary text-primary-foreground font-bold">
            Go to Login
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-3 py-4 w-full pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <Link to="/admin">
          <Button variant="ghost" size="sm" className="h-9 w-9 p-0 rounded-xl">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="font-display font-black text-xl text-foreground">
            {t("admin.settings")}
          </h1>
          <p className="text-xs text-muted-foreground">
            Store configuration & integrations
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {/* Store Info */}
        <SettingsSection icon={Store} title="Store Information">
          <div className="flex flex-col gap-3">
            <div>
              <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wide">
                Store Name
              </Label>
              <Input
                value="QuickKirana"
                readOnly
                className="mt-1.5 bg-muted/50 font-bold"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wide">
                  Delivery Charge
                </Label>
                <Input
                  value="₹40"
                  readOnly
                  className="mt-1.5 bg-muted/50 font-bold text-accent"
                />
              </div>
              <div>
                <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wide">
                  Pickup Charge
                </Label>
                <Input
                  value="FREE"
                  readOnly
                  className="mt-1.5 bg-muted/50 font-bold text-accent"
                />
              </div>
            </div>
            <div>
              <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wide">
                Delivery Promise
              </Label>
              <Input
                value="10 minutes"
                readOnly
                className="mt-1.5 bg-muted/50"
              />
            </div>
          </div>
        </SettingsSection>

        {/* Account */}
        <SettingsSection icon={Shield} title="Admin Account">
          <div className="flex flex-col gap-3">
            <div>
              <Label className="text-xs font-bold text-muted-foreground uppercase tracking-wide">
                Admin Email
              </Label>
              <Input
                value={adminEmail ?? ""}
                readOnly
                className="mt-1.5 bg-muted/50"
                data-ocid="settings-admin-email"
              />
            </div>
            <p className="text-xs text-muted-foreground">
              Admin credentials are verified by the backend canister. Password
              changes require backend configuration.
            </p>
            <Separator />
            <Button
              variant="outline"
              className="border-destructive/40 text-destructive hover:bg-destructive/5 font-bold"
              onClick={logout}
              data-ocid="settings-logout-btn"
            >
              <LogOut className="w-4 h-4 mr-2" />
              {t("admin.logout")}
            </Button>
          </div>
        </SettingsSection>

        {/* Notifications */}
        <SettingsSection icon={Bell} title="Notifications">
          <p className="text-sm text-muted-foreground leading-relaxed">
            Order notifications are sent via <strong>Resend</strong> email to
            the registered admin email address. OTP emails, payment links, and
            status updates are triggered automatically on order events.
          </p>
          <div className="mt-3 p-3 rounded-xl bg-muted/50 text-xs text-muted-foreground">
            Configure{" "}
            <code className="font-mono bg-muted px-1 rounded">
              RESEND_API_KEY
            </code>{" "}
            in your backend environment to enable email notifications.
          </div>
        </SettingsSection>

        {/* Integrations */}
        <SettingsSection icon={Globe} title="Integrations">
          <div className="flex flex-col divide-y divide-border">
            <IntegrationRow
              icon={CreditCard}
              name="Razorpay Payments"
              description="Payment links via Razorpay API"
              status="connected"
            />
            <IntegrationRow
              icon={Mail}
              name="Resend Email"
              description="Transactional OTP & order emails"
              status="connected"
            />
            <IntegrationRow
              icon={Bot}
              name="Anthropic Claude"
              description="AI fraud detection & stock analysis"
              status="connected"
            />
            <IntegrationRow
              icon={Bot}
              name="Cloudflare Workers AI"
              description="Llama 3.1 fallback (zero-cost AI)"
              status="optional"
            />
          </div>
          <div className="mt-4 p-3 rounded-xl bg-primary/5 border border-primary/20">
            <p className="text-xs font-semibold text-foreground">
              🔑 Configure API keys via{" "}
              <code className="font-mono bg-primary/10 px-1 rounded">
                wrangler secrets
              </code>
              :
            </p>
            <ul className="mt-2 flex flex-col gap-1 text-xs text-muted-foreground font-mono">
              <li>RAZORPAY_KEY_ID · RAZORPAY_KEY_SECRET</li>
              <li>RESEND_API_KEY · ADMIN_EMAIL</li>
              <li>ANTHROPIC_API_KEY (optional)</li>
            </ul>
          </div>
        </SettingsSection>

        {/* Delivery info */}
        <div className="card-clean p-4 bg-primary/5 border-primary/20">
          <p className="text-xs font-bold text-foreground mb-1">⚡ Platform</p>
          <p className="text-xs text-muted-foreground">
            QuickKirana runs on the <strong>Internet Computer</strong> (ICP).
            Backend is a Motoko canister — no servers, no cloud bills. Data is
            stored on-chain with full sovereignty.
          </p>
        </div>
      </div>
    </div>
  );
}
