"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";

export default function Mandalagrid() {
    const router = useRouter();
    const params = useParams();
    const cellId = params?.id; // URLの [id] (0~8)

    // 保存先のキーを動的に作成 (メインなら 'main', 詳細なら 'cell-0' など)
    const storageKey = cellId !== undefined ? `mandala-data-${cellId}` : "mandala-data-main";
    const parentKey = "mandala-data-main"; // 親(中心)のデータキー

    const [values, setValues] = useState(Array(9).fill(""));

    // 1. 初回読み込み：自分のページ専用のデータを復元
    useEffect(() => {
        const saved = localStorage.getItem(storageKey);
        if (saved) {
            setValues(JSON.parse(saved));
        } else {
            // データがない場合、詳細ページなら真ん中だけ親から持ってくる
            setValues(Array(9).fill(""));
        }
    }, [storageKey]);

    // 2. 変更時に自分のページ専用の場所へ保存
    const handleChange = (index: number, newText: string) => {
        const nextValues = [...values];
        nextValues[index] = newText;
        setValues(nextValues);
        localStorage.setItem(storageKey, JSON.stringify(nextValues));
    };

    const bgColor = [
        "bg-blue-500/50", "bg-green-500/50", "bg-yellow-500/50",
        "bg-orange-500/50", "bg-[#136a7a]", "bg-rose-500/50",
        "bg-slate-500/50", "bg-red-500/50", "bg-purple-500/50"
    ];

    return (
        <div className="grid grid-cols-3 gap-1.5 w-full max-w-[450px] mx-auto p-2 bg-white/20 backdrop-blur-lg rounded-2xl border border-white/30 shadow-lg">
            {values.map((v, i) => {
                let displayValue = v;
                let isReadOnly = false;

                // 詳細ページかつ真ん中のマスの時だけ、親のデータを強制表示
                if (cellId !== undefined && i === 4) {
                    const parentSaved = localStorage.getItem(parentKey);
                    if (parentSaved) {
                        const parentData = JSON.parse(parentSaved);
                        displayValue = parentData[Number(cellId)]; // 親の入力内容を反映
                        isReadOnly = true;
                    }
                }

                return (
                    <div key={i} className="relative group aspect-square">
                        <input
                            className={`w-full h-full p-2 text-center text-sm font-bold focus:outline-none focus:ring-2 focus:ring-white transition-all rounded-lg ${bgColor[i]} text-white placeholder:text-white/40`}
                            placeholder={i === 4 ? (cellId !== undefined ? "目標" : "メイン目標") : "要素"}
                            value={displayValue}
                            onChange={(e) => handleChange(i, e.target.value)}
                            readOnly={isReadOnly}
                        />
                        {/* 詳細ボタンはトップページ(cellIdがない時)だけ表示 */}
                        {i !== 4 && cellId === undefined && (
                            <button
                                onClick={() => router.push(`/cell/${i}`)}
                                className="absolute bottom-1 right-1 bg-white/90 hover:bg-white text-[#136a7a] text-[10px] font-bold px-2 py-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-all shadow-lg"
                            >
                                詳細
                            </button>
                        )}
                    </div>
                );
            })}
        </div>
    );
}