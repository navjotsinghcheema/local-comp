import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Visual Docs Layout',
    description: 'AI generated visual documentation from notes about the codebase',
}

export default function VisualDocsLayout({ children }: { children: React.ReactNode }) {
    return <div className="w-full h-screen bg-gray-900 p-8 overflow-auto">
        {children}
    </div>
}