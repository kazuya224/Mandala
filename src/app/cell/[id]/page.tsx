"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Mandalagrid from "@/components/Grid";

export default function CellDetailPage() {
  const params = useParams();
  const id = params.id; // URLの [id] 部分を取得

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] flex flex-col items-center p-8">
      {/* 戻るボタン */}
      <Link href="/" className="self-center text-sm text-[#136a7a] hover:underline mb-4">
        ← トップへ戻る
      </Link>
      
      <h1 className="text-xl font-bold text-[#136a7a] mb-6">
        要素 {Number(id) + 1} の詳細
      </h1>

      <div className="w-full flex justify-center">
        <Mandalagrid />
      </div>
    </main>
  );
}