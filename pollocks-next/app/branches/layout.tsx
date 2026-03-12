import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Our Branches - Pollocks School",
    description: "Explore the various campuses of Pollocks International School across the region.",
};

export default function BranchesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return <>{children}</>;
}
