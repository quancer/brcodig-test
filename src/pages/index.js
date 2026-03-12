"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

export default function LogicQuizApp() {
  const questions = [
    {
      id: 1,
      question: "2, 4, 6, 8, ?",
      options: ["9", "10", "11", "12"],
      answer: "10",
    },
    {
      id: 2,
      question: "1, 3, 6, 10, ?",
      options: ["12", "14", "15", "16"],
      answer: "15",
    },
    {
      id: 3,
      question: "5, 10, 20, 40, ?",
      options: ["60", "70", "80", "90"],
      answer: "80",
    },
    {
      id: 4,
      question: "Аль тоо өөр вэ? 4, 6, 8, 9",
      options: ["4", "6", "8", "9"],
      answer: "9",
    },
    {
      id: 5,
      question: "Нэг ангид 30 сурагч байна. Хөвгүүд 12 бол охид хэд вэ?",
      options: ["16", "17", "18", "19"],
      answer: "18",
    },
    {
      id: 6,
      question:
        "3 муур 3 хулганыг 3 минутанд барьдаг. 9 муур 9 хулганыг хэдэн минутанд барих вэ?",
      options: ["3", "6", "9", "12"],
      answer: "3",
    },
    {
      id: 7,
      question: "Дараах тоонуудын аль нь 3-т үлдэгдэлгүй хуваагдах вэ?",
      options: ["14", "15", "17", "20"],
      answer: "15",
    },
    {
      id: 8,
      question: "10, 20, 30, 40, ?",
      options: ["45", "50", "55", "60"],
      answer: "50",
    },
    {
      id: 9,
      question:
        "Нэг тоог 2-оор үржүүлээд 6 нэмэхэд 20 болсон. Анхны тоо хэд вэ?",
      options: ["5", "6", "7", "8"],
      answer: "7",
    },
    {
      id: 10,
      question: "8, 16, 24, 32, ?",
      options: ["36", "40", "42", "48"],
      answer: "40",
    },
    {
      id: 11,
      question: "Аль дүрэмд тохирох дараагийн тоо вэ? 3, 9, 27, ?",
      options: ["54", "72", "81", "99"],
      answer: "81",
    },
    {
      id: 12,
      question: "Аль нь анхны тоо вэ?",
      options: ["21", "27", "29", "33"],
      answer: "29",
    },
    {
      id: 13,
      question: "7 хоногт 7 өдөр байдаг. 3 долоо хоногт хэдэн өдөр байх вэ?",
      options: ["14", "18", "21", "24"],
      answer: "21",
    },
    {
      id: 14,
      question: "100-аас 1-ийг 10 удаа хасвал хэд үлдэх вэ?",
      options: ["0", "10", "90", "99"],
      answer: "90",
    },
    {
      id: 15,
      question: "6, 12, 18, 24, ?",
      options: ["28", "30", "32", "36"],
      answer: "30",
    },
    {
      id: 16,
      question: "Хэрэв 4 + 4 = 16, 5 + 5 = 20 бол 6 + 6 = ?",
      options: ["22", "24", "26", "30"],
      answer: "24",
    },
    {
      id: 17,
      question: "1, 2, 4, 8, 16, ?",
      options: ["24", "30", "32", "36"],
      answer: "32",
    },
    {
      id: 18,
      question:
        "2 ээж, 2 охин дэлгүүр явжээ. Гэхдээ нийт 3 хүн байсан. Яагаад?",
      options: [
        "Нэг нь яваагүй",
        "Эмээ, ээж, охин байсан",
        "Тоолсон нь буруу",
        "Ихэр байсан",
      ],
      answer: "Эмээ, ээж, охин байсан",
    },
    {
      id: 19,
      question: "Нэг цагт 60 минут байдаг. Хагас цагт хэдэн минут байдаг вэ?",
      options: ["20", "25", "30", "35"],
      answer: "30",
    },
    {
      id: 20,
      question: "Аль нь бусдаасаа өөр вэ? 12, 18, 24, 25",
      options: ["12", "18", "24", "25"],
      answer: "25",
    },
  ];

  const router = useRouter();
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleSelect = (questionId, option) => {
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const score = useMemo(() => {
    return questions.reduce((total, q) => {
      return answers[q.id] === q.answer ? total + 1 : total;
    }, 0);
  }, [answers, questions]);

  const getEvaluation = (score) => {
    if (score >= 18) {
      return {
        title: "Маш өндөр үнэлгээ",
        text: "Таны логик сэтгэлгээ маш сайн байна. Олимпиадын бэлтгэлийн ахисан түвшний сургалтад хамрагдах боломжтой.",
      };
    }
    if (score >= 15) {
      return {
        title: "Сайн үнэлгээ",
        text: "Таны суурь чадвар сайн байна. C++ олимпиадын бэлтгэлийн сургалтад элсэхэд тохиромжтой.",
      };
    }
    if (score >= 10) {
      return {
        title: "Дундаж үнэлгээ",
        text: "Танд боломж байна. Суурь логик болон программчлалын анхан шатны хичээл үзвэл хурдан ахина.",
      };
    }
    return {
      title: "Сууриа бэхжүүлэх шаардлагатай",
      text: "Та логик бодлогын анхан шатны дасгалууд дээр ажиллаад дахин соривол илүү өндөр оноо авах боломжтой.",
    };
  };

  const evaluation = getEvaluation(score);

  const resetQuiz = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white p-4 md:p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-500 p-6 shadow-2xl">
          <h1 className="text-3xl md:text-5xl font-black leading-tight">
            BR CODING KHUVSGUL
          </h1>
          <h1 className="text-3xl md:text-5xl font-black leading-tight">
            20 Логик Бодлогын Сорил
          </h1>
          <p className="mt-3 text-base md:text-lg text-white/90">
            Программчлалын олимпиадын анхан шатны сурагчдад зориулсан онлайн
            шалгалт. Асуулт бүрээс нэг хариулт сонгоод төгсгөлд нь оноо болон
            дүгнэлтээ хараарай.
          </p>
        </div>

        <div className="grid gap-6">
          {questions.map((q, index) => {
            const selected = answers[q.id];
            const isCorrect = selected === q.answer;

            return (
              <div
                key={q.id}
                className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-lg backdrop-blur-sm"
              >
                <div className="mb-4 flex items-start justify-between gap-4">
                  <h2 className="text-lg md:text-xl font-bold">
                    {index + 1}. {q.question}
                  </h2>
                  <span className="rounded-full bg-cyan-500/20 px-3 py-1 text-sm font-semibold text-cyan-300 whitespace-nowrap">
                    {q.id}/20
                  </span>
                </div>

                <div className="grid gap-3 md:grid-cols-2">
                  {q.options.map((option) => {
                    const isSelected = selected === option;
                    let optionClass =
                      "border-white/10 bg-slate-900/60 hover:border-cyan-400 hover:bg-slate-800";

                    if (submitted && option === q.answer) {
                      optionClass = "border-green-400 bg-green-500/20";
                    } else if (submitted && isSelected && option !== q.answer) {
                      optionClass = "border-red-400 bg-red-500/20";
                    } else if (isSelected) {
                      optionClass = "border-cyan-400 bg-cyan-500/20";
                    }

                    return (
                      <button
                        key={option}
                        onClick={() => handleSelect(q.id, option)}
                        className={`rounded-2xl border px-4 py-3 text-left transition ${optionClass}`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div className="mt-4 rounded-2xl bg-slate-900/70 p-3 text-sm md:text-base">
                    {isCorrect ? (
                      <span className="font-semibold text-green-400">
                        Зөв хариулсан.
                      </span>
                    ) : (
                      <span>
                        <span className="font-semibold text-red-400">
                          Буруу.
                        </span>{" "}
                        Зөв хариулт:{" "}
                        <span className="font-semibold text-green-400">
                          {q.answer}
                        </span>
                      </span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="sticky bottom-4 mt-8 rounded-3xl border border-white/10 bg-slate-900/90 p-5 shadow-2xl backdrop-blur-md">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-white/70">Сонгосон хариулт</p>
              <p className="text-xl font-bold">
                {Object.keys(answers).length} / 20
              </p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  if (Object.keys(answers).length === 0) return;
                  const finalScore = questions.reduce((total, q) => {
                    return answers[q.id] === q.answer ? total + 1 : total;
                  }, 0);

                  router.push(`/result?score=${finalScore}`);
                }}
                className="rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-bold text-white shadow-lg transition hover:scale-[1.02]"
              >
                Оноо бодох
              </button>
              <button
                onClick={resetQuiz}
                className="rounded-2xl border border-white/15 bg-white/5 px-6 py-3 font-bold text-white transition hover:bg-white/10"
              >
                Дахин эхлэх
              </button>
            </div>
          </div>
        </div>

        {submitted && (
          <div className="mt-8 rounded-3xl border border-yellow-400/30 bg-gradient-to-r from-yellow-500/15 via-orange-500/10 to-pink-500/15 p-6 shadow-2xl">
            <h3 className="text-2xl md:text-3xl font-black">
              Таны оноо: {score} / 20
            </h3>
            <p className="mt-3 text-xl font-bold text-yellow-300">
              {evaluation.title}
            </p>
            <p className="mt-2 text-base md:text-lg text-white/90">
              {evaluation.text}
            </p>

            <div className="mt-5 grid gap-3 md:grid-cols-4">
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-sm text-white/70">18–20</p>
                <p className="font-bold text-green-400">Маш өндөр</p>
              </div>
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-sm text-white/70">15–17</p>
                <p className="font-bold text-cyan-400">Сайн</p>
              </div>
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-sm text-white/70">10–14</p>
                <p className="font-bold text-yellow-400">Дундаж</p>
              </div>
              <div className="rounded-2xl bg-white/5 p-4">
                <p className="text-sm text-white/70">0–9</p>
                <p className="font-bold text-red-400">Суурь бэхжүүлэх</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
