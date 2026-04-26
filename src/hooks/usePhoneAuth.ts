import { useRef, useState } from "react";
import { RecaptchaVerifier, signInWithPhoneNumber } from "firebase/auth";
import type { ConfirmationResult, User } from "firebase/auth";
import { auth } from "../config/firebase";

type Step = "PHONE" | "OTP";

export function usePhoneAuth() {
  const [step, setStep] = useState<Step>("PHONE");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);

  const confirmationResultRef = useRef<ConfirmationResult | null>(null);
  const recaptchaVerifierRef = useRef<RecaptchaVerifier | null>(null);

  const setupRecaptcha = () => {
    if (recaptchaVerifierRef.current) return;

    recaptchaVerifierRef.current = new RecaptchaVerifier(
      auth,
      "recaptcha-container",
      { size: "invisible" }
    );
  };

  const sendOtp = async () => {
    setError(null);
    setLoading(true);

    try {
      setupRecaptcha();

      const formattedNumber = phoneNumber.startsWith("+")
        ? phoneNumber
        : `+91${phoneNumber}`;

      const result = await signInWithPhoneNumber(
        auth,
        formattedNumber,
        recaptchaVerifierRef.current!
      );

      confirmationResultRef.current = result;
      setStep("OTP");
    } catch (err: any) {
      setError(
        err.message || "Failed to send OTP. Check the number and try again."
      );
      recaptchaVerifierRef.current?.clear();
      recaptchaVerifierRef.current = null;
    } finally {
      setLoading(false);
    }
  };

  const verifyOtp = async () => {
    setError(null);
    setLoading(true);

    try {
      const result = await confirmationResultRef.current!.confirm(otp);
      const loggedInUser = result.user;

      const idToken = await loggedInUser.getIdToken(true);
      sessionStorage.setItem("userToken", idToken);

      setUser(loggedInUser);
    } catch (err: any) {
      setError("Invalid OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setStep("PHONE");
    setPhoneNumber("");
    setOtp("");
    setError(null);
    setUser(null);
    confirmationResultRef.current = null;
    recaptchaVerifierRef.current?.clear();
    recaptchaVerifierRef.current = null;
  };

  return {
    step,
    phoneNumber,
    setPhoneNumber,
    otp,
    setOtp,
    loading,
    error,
    user,
    sendOtp,
    verifyOtp,
    reset,
  };
}
