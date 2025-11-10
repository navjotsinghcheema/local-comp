"use client";
import { Button } from "@comp/ui/button";
import { redirect } from "next/navigation";

export default function VisualDocsPage() {
    return (
        <div className="flex items-center justify-center flex-col">
            <div className="flex flex-col items-center justify-center align-center">
                <h1 className="font-bold font-size-sm mb-8 text-gray-50 dark:text-white w-fit">Visual Docs</h1>
                <p className="text-gray-100 max-w-4xl text-center mb-16">The project is a compliance service for organisations, which utilises AI agents to automate compliance work.
                    They claim to enable faster compliance turnarounds for frameworks like SOC2, ISO 27001 and GDPR.
                    It is a monorepo built with React/Next.js, Prisma/PostgreSQL and Turbo/Bun
                </p>
                
                <div className="flex gap-4 flex-wrap">
                    <Button className="m-auto w-fit" onClick={() => redirect('/visual-docs/architecture-diagram')}>Architecture</Button>
                    <Button className="m-auto w-fit" onClick={() => redirect('/visual-docs/route-diagram')}>Routes</Button>
                    <Button className="m-auto w-fit" onClick={() => redirect('/visual-docs/route-diagram')}>State flow</Button>
                    <Button className="m-auto w-fit" onClick={() => redirect('/visual-docs/bun-audit')}>Bun audit</Button>
                </div>
            </div>
        </div>
    )
}