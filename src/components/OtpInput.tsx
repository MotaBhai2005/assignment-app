import { useRef } from "react";
import type { ClipboardEvent, KeyboardEvent } from "react";

interface Props {
  value: string;
  onChange: (val: string) => void;
}

export function OtpInput({ value, onChange }: Props) {
  const digits = value.padEnd(6, " ").split("").slice(0, 6);
  const refs = useRef<(HTMLInputElement | null)[]>([]);

  const update = (index: number, char: string) => {
    const arr = digits.map((d) => (d === " " ? "" : d));
    arr[index] = char;
    onChange(arr.join(""));
  };

  const handleChange = (index: number, val: string) => {
    const char = val.replace(/\D/g, "").slice(-1);
    update(index, char);
    if (char && index < 5) refs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index: number, e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (digits[index].trim() === "" && index > 0) {
        refs.current[index - 1]?.focus();
        update(index - 1, "");
      } else {
        update(index, "");
      }
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    onChange(pasted.padEnd(6, " ").slice(0, 6).replace(/ /g, ""));
    const focusIndex = Math.min(pasted.length, 5);
    refs.current[focusIndex]?.focus();
  };

  return (
    <div role="group" aria-label="One-time password input" className="flex gap-2 sm:gap-4 justify-center">
      {digits.map((digit, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="tel"
          inputMode="numeric"
          maxLength={1}
          value={digit.trim()}
          aria-label={`Digit ${i + 1}`}
          onChange={(e) => handleChange(i, e.target.value)}
          onKeyDown={(e) => handleKeyDown(i, e)}
          onPaste={handlePaste}
          className="w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-bold glass-input rounded-xl hover:bg-slate-800/60"
        />
      ))}
    </div>
  );
}