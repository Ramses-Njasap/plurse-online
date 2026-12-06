// src/components/solution-pages/CheckList.tsx

import { Icon } from "./Icons";

export default function CheckList({ items }: { items: string[] }) {
    return (
        <ul className="flex flex-col gap-3.5 list-none p-0 m-0">
            {items.map(item => (
                <li key={item} className="flex items-start gap-3">
                    <span
                        className="flex items-center justify-center rounded-full shrink-0 mt-[1px]"
                        style={{
                            width: "22px",
                            height: "22px",
                            background: "var(--brand-light)",
                            color: "var(--brand)",
                            border: "1px solid rgba(59,130,246,0.2)",
                        }}
                    >
                        <Icon name="check" size={12} />
                    </span>
                    <span className="text-[14.5px] leading-[1.6]" style={{ color: "var(--foreground)" }}>
                        {item}
                    </span>
                </li>
            ))}
        </ul>
    );
}