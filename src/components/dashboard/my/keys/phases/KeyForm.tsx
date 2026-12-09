
"use client";

import { useState } from "react";
import type { KeyType } from "@/types/users.types";
import {
    Field,
    TextInput,
    Toggle,
    InfoRow,
} from "../../keys/new-key-modal/ModalPrimitives";

import { useCurrentUser } from "@/context/CurrentUserContext";

const TRIAL_AMOUNT = 500;
const LIFETIME_AMOUNT = 15000;

function generateKeyCode(): string {
    const seg = () =>
        Math.random().toString(36).slice(2, 10).toUpperCase();

    return `PLURSE-${seg()}-${seg()}`;
}

export interface KeyFormValues {
    key_code: string;
    key_type: KeyType;
    amount: number;
    deduct_trial_fee: boolean;
}

interface KeyFormProps {
    onRequestCreate: (values: KeyFormValues) => void;
    onRequestCreateAndLink: (values: KeyFormValues) => void;
    createOnlyMode?: boolean;
    anonUser?: boolean;
}

export function KeyForm({
    onRequestCreate,
    onRequestCreateAndLink,
    createOnlyMode = false,
}: KeyFormProps) {

    // --------------------------------------------------
    // AUTHENTICATION
    // --------------------------------------------------

    const currentUser = useCurrentUser();

    const isAuthenticated = Boolean(
        currentUser?.id && currentUser?.isActive
    );

    // --------------------------------------------------
    // FORM STATE
    // --------------------------------------------------

    const [keyCode] = useState(() => generateKeyCode());

    const [keyType, setKeyType] = useState<KeyType>("TRIAL");

    const [amount, setAmount] = useState<number>(TRIAL_AMOUNT);

    // Keep the input value as a string so users can temporarily
    // clear and replace the entire amount while editing.
    const [amountInput, setAmountInput] = useState<string>(
        String(TRIAL_AMOUNT)
    );

    const [deductFee, setDeductFee] = useState(false);

    // --------------------------------------------------
    // PRICING PERMISSIONS
    // --------------------------------------------------

    const amountEditable =
        keyType === "LIFETIME" && isAuthenticated;

    // --------------------------------------------------
    // KEY TYPE CHANGE
    // --------------------------------------------------

    function handleKeyTypeChange(type: KeyType) {
        setKeyType(type);

        if (type === "TRIAL") {
            setAmount(TRIAL_AMOUNT);
            setAmountInput(String(TRIAL_AMOUNT));
            setDeductFee(false);
        } else {
            // Always start lifetime keys at the minimum.
            setAmount(LIFETIME_AMOUNT);
            setAmountInput(String(LIFETIME_AMOUNT));
        }
    }

    // --------------------------------------------------
    // AMOUNT CHANGE
    // --------------------------------------------------

    function handleAmountChange(value: string) {

        if (!amountEditable) return;

        // Allow the field to be temporarily empty while editing.
        if (value === "") {
            setAmountInput("");
            return;
        }

        // Only accept whole numbers.
        if (!/^\d+$/.test(value)) return;

        setAmountInput(value);

        const newAmount = Number(value);

        if (!Number.isSafeInteger(newAmount)) return;

        // Update the amount even if it is temporarily below
        // the minimum. Validation happens on blur and before
        // proceeding to the next step.
        setAmount(newAmount);
    }

    // --------------------------------------------------
    // AMOUNT BLUR VALIDATION
    // --------------------------------------------------

    function handleAmountBlur() {

        if (!amountEditable) return;

        const enteredAmount = Number(amountInput);

        // Restore the minimum if the field is empty,
        // invalid, or below 15,000 XAF.
        if (
            amountInput.trim() === "" ||
            !Number.isSafeInteger(enteredAmount) ||
            enteredAmount < LIFETIME_AMOUNT
        ) {
            setAmount(LIFETIME_AMOUNT);
            setAmountInput(String(LIFETIME_AMOUNT));
            return;
        }

        // Keep the entered amount if it meets the minimum.
        setAmount(enteredAmount);
        setAmountInput(String(enteredAmount));
    }

    // --------------------------------------------------
    // VALIDATION
    // --------------------------------------------------

    const isAmountValid =
        keyType === "TRIAL"
            ? amount === TRIAL_AMOUNT
            : Number.isSafeInteger(amount) &&
            amount >= LIFETIME_AMOUNT;

    // --------------------------------------------------
    // VALIDATE AND BUILD PAYLOAD
    // --------------------------------------------------

    function getPayload(): KeyFormValues | null {

        if (!isAmountValid) return null;

        if (keyType === "TRIAL" && amount !== TRIAL_AMOUNT) {
            return null;
        }

        if (
            keyType === "LIFETIME" &&
            (
                !Number.isSafeInteger(amount) ||
                amount < LIFETIME_AMOUNT
            )
        ) {
            return null;
        }

        return {
            key_code: keyCode,
            key_type: keyType,
            amount,
            deduct_trial_fee: keyType === "TRIAL" && deductFee,
        };
    }

    // --------------------------------------------------
    // ACTIONS
    // --------------------------------------------------

    function handleCreate() {
        const payload = getPayload();

        if (!payload) return;

        onRequestCreate(payload);
    }

    function handleCreateAndLink() {
        const payload = getPayload();

        if (!payload) return;

        onRequestCreateAndLink(payload);
    }

    // --------------------------------------------------
    // RENDER
    // --------------------------------------------------

    return (
        <div className="space-y-5">

            {/* KEY CODE */}

            <Field
                label="Key code"
                hint="Auto-generated. Cannot be changed."
            >
                <TextInput
                    value={keyCode}
                    readOnly
                />
            </Field>

            {/* KEY TYPE */}

            <Field label="Key type">
                <div className="grid grid-cols-2 gap-2">
                    {(["TRIAL", "LIFETIME"] as KeyType[]).map((type) => (
                        <button
                            key={type}
                            type="button"
                            onClick={() => handleKeyTypeChange(type)}
                            className="rounded-xl border py-3 text-[13px] font-medium capitalize transition-all"
                            style={
                                keyType === type
                                    ? {
                                        borderColor: "var(--brand)",
                                        background: "var(--brand-light)",
                                        color: "var(--brand)",
                                    }
                                    : {
                                        borderColor: "var(--border)",
                                        background: "white",
                                        color: "var(--text-muted)",
                                    }
                            }
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </Field>

            {/* ACTIVATION STATUS */}

            <div
                className="flex items-center justify-between rounded-xl px-4 py-3"
                style={{
                    background: "var(--surface-muted)",
                    border: "1px solid var(--border)",
                }}
            >
                <div>
                    <p
                        className="text-[13px] font-medium"
                        style={{ color: "var(--foreground)" }}
                    >
                        Active
                    </p>

                    <p
                        className="text-[11px]"
                        style={{ color: "var(--text-subtle)" }}
                    >
                        Keys are inactive at creation and activated upon first use.
                    </p>
                </div>

                <Toggle checked={false} disabled />
            </div>

            {/* AMOUNT */}

            <Field
                label="Amount (XAF)"
                hint={
                    keyType === "TRIAL"
                        ? "Fixed at 500 XAF for trial keys."
                        : amountEditable
                            ? "Minimum 15,000 XAF. Enter any higher amount."
                            : "Fixed at 15,000 XAF. Sign in to customize your lifetime key price."
                }
            >
                <TextInput
                    type="number"
                    value={amountInput}
                    onChange={handleAmountChange}
                    onBlur={handleAmountBlur}
                    readOnly={!amountEditable}
                    disabled={!amountEditable}
                />
            </Field>

            {/* TRIAL FEE */}

            {keyType === "TRIAL" && (
                <div className="flex items-center justify-between">
                    <div>
                        <p
                            className="text-[13px] font-medium"
                            style={{ color: "var(--foreground)" }}
                        >
                            Deduct trial fee
                        </p>

                        <p
                            className="text-[11px]"
                            style={{ color: "var(--text-subtle)" }}
                        >
                            Deduct the trial amount from the first billing cycle.
                        </p>
                    </div>

                    <Toggle
                        checked={deductFee}
                        onChange={setDeductFee}
                    />
                </div>
            )}

            {/* SUMMARY */}

            <div
                className="space-y-2 rounded-xl p-4"
                style={{
                    background: "var(--surface-muted)",
                    border: "1px solid var(--border)",
                }}
            >
                <InfoRow
                    label="Key code"
                    value={
                        <span className="font-mono text-[12px]">
                            {keyCode.slice(0, 15)}…
                        </span>
                    }
                />

                <InfoRow
                    label="Type"
                    value={keyType === "TRIAL" ? "Trial" : "Lifetime"}
                />

                <InfoRow
                    label="Amount"
                    value={`${amount.toLocaleString()} XAF`}
                />

                {keyType === "TRIAL" && (
                    <InfoRow
                        label="Deduct fee"
                        value={deductFee ? "Yes" : "No"}
                    />
                )}

                <InfoRow
                    label="Is active"
                    value="No (set on first use)"
                />
            </div>

            {/* PAYMENT NOTICE */}

            <div
                className="space-y-2 rounded-xl p-3"
                style={{
                    background: "rgba(245,158,11,0.06)",
                    border: "1px solid rgba(245,158,11,0.2)",
                }}
            >
                <p
                    className="text-center text-[11px] font-medium"
                    style={{ color: "#d97706" }}
                >
                    Payment of {amount.toLocaleString()} XAF is required to proceed.
                </p>
            </div>

            {/* ACTIONS */}

            <div className="space-y-2 pt-1">

                {!createOnlyMode && (
                    <button
                        type="button"
                        onClick={handleCreateAndLink}
                        disabled={!isAmountValid}
                        className="h-[42px] w-full rounded-xl text-[13px] font-medium text-white transition-all disabled:cursor-not-allowed disabled:opacity-50"
                        style={{ background: "var(--brand)" }}
                        onMouseEnter={(e) => {
                            if (!isAmountValid) return;

                            e.currentTarget.style.background =
                                "var(--brand-hover)";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background =
                                "var(--brand)";
                        }}
                    >
                        Create &amp; link to a business
                    </button>
                )}

                <button
                    type="button"
                    onClick={handleCreate}
                    disabled={!isAmountValid}
                    className="h-[42px] w-full rounded-xl text-[13px] font-medium transition-all disabled:cursor-not-allowed disabled:opacity-50"
                    style={
                        createOnlyMode
                            ? {
                                background: "var(--brand)",
                                color: "white",
                            }
                            : {
                                borderColor: "var(--border)",
                                color: "var(--text-muted)",
                                background: "white",
                                border: "1px solid var(--border)",
                            }
                    }
                    onMouseEnter={(e) => {
                        if (!isAmountValid) return;

                        e.currentTarget.style.background =
                            createOnlyMode
                                ? "var(--brand-hover)"
                                : "var(--surface-muted)";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background =
                            createOnlyMode
                                ? "var(--brand)"
                                : "white";
                    }}
                >
                    {createOnlyMode
                        ? "Continue to payment"
                        : "Create only"}
                </button>

            </div>
        </div>
    );
}
