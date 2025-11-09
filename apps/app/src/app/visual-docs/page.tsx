"use client";
import { Button } from "@comp/ui/button";
import { redirect } from "next/navigation";

export default function VisualDocsPage() {
    return (
        <div className="h-screen flex items-center justify-center flex-col">
            <div className="flex flex-col items-center justify-center align-center">
                <h1 className="font-bold mb-8 text-gray-50 dark:text-white w-fit">Visual Docs Page</h1>
                <div className="flex gap-4 flex-wrap">
                    <Button className="m-auto w-fit" onClick={() => redirect('/visual-docs/route-diagram')}>Route diagram</Button>
                    <Button className="m-auto w-fit" onClick={() => redirect('/visual-docs/route-diagram')}>State flow diagram</Button>
                </div>
            </div>            
        </div>
    )
}