import { useState } from "react";
import { AlvaSelect } from "@/components/shared/AlvaSelect";
import { TextureButton } from "@/components/ui/texture-button";
import { sendTestEmail, type ApiTestEmailKind } from "@/lib/api/communications";
import { ApiError } from "@/lib/api/client";
import { reportApiError } from "@/lib/api/reportApiError";
import { alvaToast } from "@/lib/alva-toast";

/** The `TestEmailKind`s, by what each email is. "To admins" ones go to admins. */
const KINDS: { value: ApiTestEmailKind; label: string }[] = [
  { value: "invitation", label: "Invitation" },
  { value: "welcome", label: "Welcome" },
  { value: "account_pending", label: "Account waiting for approval" },
  { value: "account_approved", label: "Account approved" },
  { value: "approval_requested_admin", label: "Account to approve, to admins" },
  { value: "reset_link", label: "Password reset link" },
  { value: "reset_requested", label: "Password reset requested" },
  { value: "reset_requested_admin", label: "Password reset requested, to admins" },
  { value: "reset_denied", label: "Password reset turned down" },
  { value: "password_changed", label: "Password changed" },
  { value: "identity_recheck", label: "Identity check again" },
  { value: "payout_account_changed", label: "Payout account linked" },
  { value: "work_assigned_review", label: "Clips waiting to review" },
  { value: "work_assigned_annotation", label: "Work waiting to annotate" },
  { value: "contributor_reported_admin", label: "Contributor reported, to admins" },
  { value: "admin_sign_in_code", label: "Admin sign-in code" },
  { value: "admin_recovery_code_used", label: "Admin recovery code used" },
  { value: "admin_recovery_codes_issued", label: "Admin recovery codes made" },
];

/**
 * One of the emails the platform sends by itself, filled with made-up
 * details, sent to this admin to see in a real mail app.
 */
export function PlatformEmailTest() {
  const [kind, setKind] = useState<ApiTestEmailKind>("invitation");
  const [sending, setSending] = useState(false);

  const send = async () => {
    setSending(true);
    try {
      const sent = await sendTestEmail({ kind });
      alvaToast.success(`Test sent to ${sent.sent_to}`);
    } catch (cause) {
      if (cause instanceof ApiError && cause.status === 503) {
        alvaToast.error("Email is unavailable on the server.");
        return;
      }
      alvaToast.error(reportApiError(cause, "Could not send the test.") ?? "Could not send the test.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <AlvaSelect
        aria-label="Platform email"
        className="min-w-0 flex-1"
        value={kind}
        onValueChange={(value) => setKind(value as ApiTestEmailKind)}
        options={KINDS}
      />
      <TextureButton variant="minimal" size="sm" className="w-auto shrink-0" loading={sending} onClick={() => void send()}>
        Send me a test
      </TextureButton>
    </div>
  );
}
