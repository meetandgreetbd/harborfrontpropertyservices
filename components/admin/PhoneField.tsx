"use client";

import { useState } from "react";
import { countryCodes, formatLocal, joinPhone, splitPhone } from "@/lib/phone";
import { ErrorText, Label, inputCls } from "./form";

/** Business phone as two parts, country code + number. Submits the joined value as `phone`. */
export function PhoneField({ defaultValue, error }: { defaultValue: string; error?: string }) {
  const initial = splitPhone(defaultValue);
  const [code, setCode] = useState(initial.code);
  const [local, setLocal] = useState(formatLocal(initial.code, initial.local) || initial.local);

  return (
    <div>
      <Label htmlFor="phoneLocal" hint={`Optional, leave empty to hide it · ${code === "+1" ? "10 digits" : "without the leading 0"}`}>
        Business phone
      </Label>
      <div className="mt-1.5 flex gap-2">
        <select
          aria-label="Country code"
          value={code}
          onChange={(e) => {
            setCode(e.target.value);
            setLocal((l) => formatLocal(e.target.value, l));
          }}
          className={inputCls(!!error, "w-[8.5rem] shrink-0")}
        >
          {countryCodes.map((c) => (
            <option key={c.code} value={c.code}>
              {c.code} {c.label}
            </option>
          ))}
        </select>
        <input
          id="phoneLocal"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          value={local}
          onChange={(e) => setLocal(formatLocal(code, e.target.value))}
          placeholder={code === "+1" ? "(555) 123-4567" : "20 7946 0958"}
          aria-invalid={!!error}
          className={inputCls(!!error, "min-w-0 flex-1")}
        />
      </div>
      <input type="hidden" name="phone" value={joinPhone(code, local)} />
      <ErrorText>{error}</ErrorText>
    </div>
  );
}
