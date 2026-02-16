import Mandalagrid from "@/components/Grid"

export default function Home() {
  return (
    // 背景を深いネイビーからチャコールへのグラデーションに変更
    <main className="min-h-screen bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] flex flex-col items-center p-8">
      
      {/* タイトルに光彩（Shadow）とスペーシングを調整 */}
      <h1 className="text-3xl font-extrabold text-white mb-12 tracking-widest drop-shadow-md border-b-2 border-[#136a7a] pb-2">
        MANDALA <span className="text-[#4fd1c5]">CHART</span>
      </h1>
      
      {/* チャートの背後にふんわりとした光（演出）を配置 */}
      <div className="relative w-full flex justify-center">
        {/* 背景の装飾光（ぼかし） */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-[#136a7a] rounded-full blur-[100px] opacity-20"></div>
        
        {/* チャート本体 */}
        <div className="relative z-10 shadow-2xl rounded-xl overflow-hidden ring-4 ring-white/5">
          <Mandalagrid/>
        </div>
      </div>

      
    </main>
  )
}