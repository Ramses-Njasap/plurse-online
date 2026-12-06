// src/app/(base)/solutions/software/cashflow/page.tsx
import CashFlowPage from "@/components/solutions/software/cashflow";

export const metadata = {
    title: "Cash Flow Clarity — Plurse",
    description: "From first purchase to final payment — every franc accounted for. Track income, expenses, credit and margins with Plurse.",
};

const CashFlow = () => {
    return <CashFlowPage />;
};

export default CashFlow;