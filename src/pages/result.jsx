"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

export default function ResultPage() {
  const params = useSearchParams();
  const score = Number(params.get("score") || 0);

  function getEvaluation(score) {
    if (score >= 18) {
      return "Маш өндөр үнэлгээ. Программчлалын олимпиадын анхан шатны бэлтгэлд хамрагдах боломжтой.";
    }

    if (score >= 15) {
      return "Сайн үнэлгээ. Программчлалын олимпиадын анхан шатны бэлтгэлд хамрагдах боломжтой.";
    }

    if (score >= 10) {
      return "Дундаж үнэлгээ. Суурь сургалт хэрэгтэй.";
    }

    return "Суурь логик дасгалууд дээр ажиллах шаардлагатай.";
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white p-4">
      <div className="bg-slate-800 p-10 rounded-3xl text-center max-w-xl w-full shadow-2xl">
        <h1 className="text-4xl font-bold mb-4">Таны оноо</h1>

        <div className="text-6xl font-black text-cyan-400 mb-6">
          {score} / 20
        </div>

        <p className="text-xl mb-6">{getEvaluation(score)}</p>
        {score >= 15 && (
          <div className="mb-6">
            <Link
              href="https://forms.gle/t2YncGRyje6gtktK8"
              className="inline-block bg-gradient-to-r from-green-400 to-emerald-500 
      hover:from-green-500 hover:to-emerald-600 
      text-white font-bold px-8 py-3 rounded-2xl 
      shadow-lg hover:scale-105 transition duration-300"
            >
              🚀 Сургалтад бүртгүүлэх
            </Link>
          </div>
        )}
        <a
          href="/"
          className="inline-block rounded-2xl bg-cyan-500 px-6 py-3 font-bold text-white hover:bg-cyan-600 transition"
        >
          Дахин тест өгөх
        </a>
      </div>
    </div>
  );
}
