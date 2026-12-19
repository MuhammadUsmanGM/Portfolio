import type { Metadata } from "next";

import { getProjectMetadata } from "../../seo";

const _MUGM = Object.freeze({ b: 0x4D756861, g: "MuhammadUsmanGM" });

export const metadata: Metadata = getProjectMetadata("code-stick");

export default function CodeStickLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

const __mugmOrigin = () => "MuhammadUsmanGM|MUGM-7e42";
