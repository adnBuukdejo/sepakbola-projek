import { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/footballData';

export function QuizSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIndex];
  const hasAnswered = selectedOption !== null;
  const isCorrect = selectedOption === currentQuestion.correctIndex;

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnswered) return;
    setSelectedOption(optionIndex);
    if (optionIndex === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < QUIZ_QUESTIONS.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsFinished(false);
  };

  const getResultMessage = (finalScore: number) => {
    if (finalScore >= 5) {
      return 'Keren banget! Pengetahuan bola internasionalmu sudah sekelas pengamat bola!';
    }
    if (finalScore >= 3) {
      return 'Bagus! Kamu sudah paham banyak hal seru tentang sepak bola dunia.';
    }
    return 'Awal yang oke! Coba baca lagi bagian Liga & Turnamen di atas lalu ulangi kuisnya.';
  };

  return (
    <section id="kuis" className="py-16 sm:py-20 border-t border-slate-200 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-sm font-semibold text-emerald-700 mb-2">
            04. Uji Wawasanmu
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 text-balance">
            Kuis Cepat Sepak Bola Internasional
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Jawab 6 pertanyaan singkat ini untuk ngetes seberapa jauh kamu kenal liga, klub, dan turnamen terkenal dunia.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8">
          {isFinished ? (
            <div className="text-center py-6 space-y-5">
              <p className="text-sm font-semibold text-emerald-700">Kuis Selesai</p>
              <div className="font-display text-5xl sm:text-6xl font-bold text-slate-900 tabular-nums">
                {score} / {QUIZ_QUESTIONS.length}
              </div>
              <p className="text-base text-slate-600 max-w-md mx-auto leading-relaxed">
                {getResultMessage(score)}
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-lg transition-colors min-h-[44px] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  Main Lagi
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 mb-6 border-b border-slate-100">
                <span className="text-xs font-semibold text-slate-500 font-mono tabular-nums">
                  Pertanyaan {currentIndex + 1} dari {QUIZ_QUESTIONS.length}
                </span>
                <span className="text-xs font-semibold text-emerald-700 font-mono tabular-nums">
                  Skor sementara: {score}
                </span>
              </div>

              <h3 className="text-lg sm:text-xl font-semibold text-slate-900 leading-snug mb-6">
                {currentQuestion.question}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQuestion.options.map((option, idx) => {
                  const isThisCorrect = idx === currentQuestion.correctIndex;
                  const isThisSelected = idx === selectedOption;

                  let buttonStyle =
                    'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 hover:border-slate-300';

                  if (hasAnswered) {
                    if (isThisCorrect) {
                      buttonStyle = 'bg-emerald-50 border-emerald-600 text-emerald-950 font-semibold';
                    } else if (isThisSelected) {
                      buttonStyle = 'bg-rose-50 border-rose-500 text-rose-950';
                    } else {
                      buttonStyle = 'bg-slate-50 border-slate-200 text-slate-400';
                    }
                  }

                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={hasAnswered}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm sm:text-base transition-colors min-h-[48px] flex items-center justify-between gap-3 ${
                        hasAnswered ? 'cursor-default' : 'cursor-pointer'
                      } ${buttonStyle}`}
                    >
                      <span>{option}</span>
                      {hasAnswered && isThisCorrect && (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
                      )}
                      {hasAnswered && isThisSelected && !isThisCorrect && (
                        <XCircle className="w-5 h-5 text-rose-600 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {hasAnswered && (
                <div className="mt-6 pt-5 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <p
                      className={`text-sm font-semibold inline-flex items-center gap-1.5 ${
                        isCorrect ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          Jawabanmu Benar!
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" aria-hidden="true" />
                          Belum Tepat
                        </>
                      )}
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-5 py-2.5 text-sm font-semibold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[44px] cursor-pointer"
                  >
                    {currentIndex + 1 < QUIZ_QUESTIONS.length
                      ? 'Pertanyaan Berikutnya'
                      : 'Lihat Skor Akhir'}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
