import { InputOTP } from "../packages/ui/src/components/input-otp";
export default function InputOTPExample() {
  return (
    <div className="grid gap-4">
      <InputOTP aria-label="Verification code" defaultValue="24" />
      <InputOTP
        variant="marker"
        size="sm"
        maxLength={4}
        aria-label="Four digit code"
        defaultValue="7315"
        readOnly
      />
      <InputOTP
        size="lg"
        maxLength={4}
        aria-label="Invalid code"
        defaultValue="11"
        invalid
      />
      <InputOTP
        size="sm"
        maxLength={4}
        aria-label="Unavailable code"
        disabled
      />
    </div>
  );
}
