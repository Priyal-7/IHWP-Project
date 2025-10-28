import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle, RotateCcw, Sparkles, Heart } from 'lucide-react';

export default function ConstitutionAssessment({ user, onUpdateUser, onNavigate }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResults, setShowResults] = useState(false);
  const [constitution, setConstitution] = useState(null);

  // Moderate questions - 8 questions instead of 12
  const questions = [
    {
      id: 1,
      text: "What best describes your body build?",
      options: {
        vata: "Thin, light frame with prominent joints",
        pitta: "Medium build with good muscle definition",
        kapha: "Solid, heavy build with well-developed muscles"
      }
    },
    {
      id: 2,
      text: "How would you describe your skin?",
      options: {
        vata: "Dry, thin, cool to touch, prone to cracking",
        pitta: "Sensitive, warm, prone to rashes and acne",
        kapha: "Thick, oily, smooth, cool to touch"
      }
    },
    {
      id: 3,
      text: "What about your hair?",
      options: {
        vata: "Thin, dry, brittle, tends to be curly",
        pitta: "Fine, straight, early graying, tendency to baldness",
        kapha: "Thick, oily, wavy, strong and lustrous"
      }
    },
    {
      id: 4,
      text: "Describe your appetite and digestion:",
      options: {
        vata: "Irregular appetite, variable digestion, tendency to gas",
        pitta: "Strong appetite, good digestion, can't skip meals",
        kapha: "Steady appetite, slow but steady digestion"
      }
    },
    {
      id: 5,
      text: "How do you sleep?",
      options: {
        vata: "Light sleep, easily disturbed, tendency to insomnia",
        pitta: "Moderate sleep, can wake up early, vivid dreams",
        kapha: "Deep, heavy sleep, difficult to wake up"
      }
    },
    {
      id: 6,
      text: "What's your preferred climate?",
      options: {
        vata: "Warm, humid climates",
        pitta: "Cool, dry climates",
        kapha: "Warm, dry climates"
      }
    },
    {
      id: 7,
      text: "How do you handle stress?",
      options: {
        vata: "Feel anxious, worried, scattered thoughts",
        pitta: "Become angry, irritable, critical",
        kapha: "Feel sluggish, withdrawn, avoid confrontation"
      }
    },
    {
      id: 8,
      text: "What's your typical energy pattern?",
      options: {
        vata: "Bursts of energy followed by fatigue",
        pitta: "Steady, intense energy throughout the day",
        kapha: "Slow to start, steady energy, good endurance"
      }
    }
  ];

  const handleAnswer = (questionId, dosha) => {
    setAnswers(prev => ({ ...prev, [questionId]: dosha }));
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const calculateConstitution = () => {
    const counts = { vata: 0, pitta: 0, kapha: 0 };
    
    Object.values(answers).forEach(dosha => {
      if (counts.hasOwnProperty(dosha)) {
        counts[dosha]++;
      }
    });

    // Find the dominant dosha
    const sortedDoshas = Object.entries(counts)
      .sort(([,a], [,b]) => b - a);

    const [primary, primaryCount] = sortedDoshas[0];
    const [secondary, secondaryCount] = sortedDoshas[1];

    let result;
    if (primaryCount >= 4) {
      // Single dominant dosha
      result = primary.charAt(0).toUpperCase() + primary.slice(1);
    } else if (primaryCount >= 3 && secondaryCount >= 2) {
      // Dual dosha constitution
      result = `${primary.charAt(0).toUpperCase() + primary.slice(1)}-${secondary.charAt(0).toUpperCase() + secondary.slice(1)}`;
    } else {
      // Balanced constitution
      result = "Balanced";
    }

    setConstitution(result);
    setShowResults(true);
  };

  const saveConstitution = () => {
    if (constitution) {
      const updatedUser = {
        ...user,
        constitution: constitution,
        assessmentDate: new Date().toISOString()
      };
      onUpdateUser(updatedUser);
      onNavigate('dashboard');
    }
  };

  const resetAssessment = () => {
    setAnswers({});
    setCurrentQuestion(0);
    setShowResults(false);
    setConstitution(null);
  };

  const getConstitutionDescription = (constitution) => {
    const descriptions = {
      'Vata': {
        title: 'Vata Constitution',
        emoji: '🌪️',
        color: 'from-blue-500 to-cyan-500',
        description: 'Air and Space elements dominate. You are creative, energetic, and adaptable but may experience anxiety, dry skin, and irregular digestion.',
        characteristics: ['Creative and artistic', 'Quick to learn and forget', 'Enthusiastic and energetic', 'Tendency toward anxiety', 'Irregular appetite and sleep']
      },
      'Pitta': {
        title: 'Pitta Constitution',
        emoji: '🔥',
        color: 'from-orange-500 to-red-500',
        description: 'Fire and Water elements dominate. You are intelligent, focused, and determined but may experience anger, inflammation, and heat sensitivity.',
        characteristics: ['Sharp intellect', 'Strong leadership qualities', 'Good digestion', 'Tendency toward anger', 'Heat sensitivity']
      },
      'Kapha': {
        title: 'Kapha Constitution',
        emoji: '🌱',
        color: 'from-green-500 to-emerald-500',
        description: 'Earth and Water elements dominate. You are calm, patient, and loving but may experience sluggishness, weight gain, and congestion.',
        characteristics: ['Calm and patient', 'Strong and steady', 'Good long-term memory', 'Tendency toward lethargy', 'Slow metabolism']
      },
      'Balanced': {
        title: 'Balanced Constitution',
        emoji: '⚖️',
        color: 'from-purple-500 to-pink-500',
        description: 'All three doshas are in harmony. You have the best of all constitutions with natural balance and resilience.',
        characteristics: ['Natural balance', 'Good health', 'Adaptable', 'Stable energy', 'Rare imbalances']
      }
    };

    return descriptions[constitution] || descriptions['Balanced'];
  };

  if (showResults) {
    const description = getConstitutionDescription(constitution);
    
    return (
      <div className="max-w-5xl mx-auto">
        <div className="glass rounded-3xl p-12 shadow-2xl">
          <div className="text-center mb-12">
            <div className="relative inline-block mb-8">
              <div className={`w-24 h-24 bg-gradient-to-r ${description.color} rounded-3xl flex items-center justify-center shadow-2xl animate-float`}>
                <span className="text-4xl">{description.emoji}</span>
              </div>
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full animate-pulse"></div>
            </div>
            <h2 className="text-5xl font-bold gradient-text mb-4">Assessment Complete!</h2>
            <p className="text-xl text-gray-600">Your unique constitution has been discovered</p>
          </div>

          <div className={`bg-gradient-to-r ${description.color} rounded-3xl p-12 mb-12 text-white`}>
            <div className="text-center mb-8">
              <h3 className="text-4xl font-bold mb-4">{description.title}</h3>
              <p className="text-xl opacity-90">{description.description}</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <div>
                <h4 className="text-2xl font-bold mb-6 flex items-center">
                  <Heart className="w-6 h-6 mr-3" />
                  Key Characteristics
                </h4>
                <ul className="space-y-4">
                  {description.characteristics.map((char, index) => (
                    <li key={index} className="flex items-center space-x-4">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                      <span className="text-lg">{char}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8">
                <h4 className="text-2xl font-bold mb-6 flex items-center">
                  <Sparkles className="w-6 h-6 mr-3" />
                  Assessment Summary
                </h4>
                <div className="space-y-4 text-lg">
                  <div className="flex justify-between">
                    <span>Questions Completed:</span>
                    <span className="font-bold">{questions.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Answered:</span>
                    <span className="font-bold">{Object.keys(answers).length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date:</span>
                    <span className="font-bold">{new Date().toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-6">
            <button
              onClick={saveConstitution}
              className="flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white py-6 px-8 rounded-2xl hover:from-purple-700 hover:to-pink-700 font-bold text-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Save & Continue Journey
            </button>
            <button
              onClick={resetAssessment}
              className="flex items-center justify-center space-x-3 bg-gradient-to-r from-gray-500 to-gray-600 text-white py-6 px-8 rounded-2xl hover:from-gray-600 hover:to-gray-700 font-bold text-xl transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <RotateCcw className="w-5 h-5" />
              <span>Retake Assessment</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const isAnswered = answers[currentQ.id];
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="max-w-5xl mx-auto">
      <div className="glass rounded-3xl p-12 shadow-2xl">
        {/* Header */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-8">
            <button
              onClick={() => onNavigate('dashboard')}
              className="flex items-center space-x-3 text-gray-600 hover:text-purple-600 transition-all duration-300 text-lg font-semibold"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Dashboard</span>
            </button>
            <div className="flex items-center space-x-3 bg-gradient-to-r from-purple-100 to-pink-100 px-6 py-3 rounded-full">
              <Sparkles className="w-5 h-5 text-purple-600" />
              <span className="text-lg font-semibold text-gray-700">
                Question {currentQuestion + 1} of {questions.length}
              </span>
            </div>
          </div>
          
          <div className="w-full bg-gray-200 rounded-full h-4 mb-8">
            <div 
              className="bg-gradient-to-r from-purple-600 to-pink-600 h-4 rounded-full transition-all duration-500 shadow-lg"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          
          <div className="text-center">
            <h2 className="text-4xl font-bold gradient-text mb-4">Constitution Discovery</h2>
            <p className="text-xl text-gray-600">
              Answer honestly to unlock your unique Ayurvedic constitution
            </p>
          </div>
        </div>

        {/* Question */}
        <div className="mb-12">
          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-3xl p-8 mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              {currentQ.text}
            </h3>
          </div>
          
          <div className="space-y-4">
            {Object.entries(currentQ.options).map(([dosha, option]) => (
              <label
                key={dosha}
                className={`flex items-center p-6 rounded-2xl border-2 cursor-pointer transition-all duration-300 transform hover:scale-105 ${
                  answers[currentQ.id] === dosha
                    ? 'border-purple-500 bg-gradient-to-r from-purple-100 to-pink-100 shadow-lg'
                    : 'border-gray-200 hover:border-purple-300 hover:bg-purple-50'
                }`}
              >
                <input
                  type="radio"
                  name={`question-${currentQ.id}`}
                  value={dosha}
                  checked={answers[currentQ.id] === dosha}
                  onChange={() => handleAnswer(currentQ.id, dosha)}
                  className="sr-only"
                />
                <div className={`w-6 h-6 rounded-full border-2 mr-6 flex items-center justify-center transition-all duration-300 ${
                  answers[currentQ.id] === dosha
                    ? 'border-purple-500 bg-gradient-to-r from-purple-500 to-pink-500'
                    : 'border-gray-300'
                }`}>
                  {answers[currentQ.id] === dosha && (
                    <div className="w-3 h-3 bg-white rounded-full"></div>
                  )}
                </div>
                <span className="text-gray-700 font-semibold text-lg">{option}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={prevQuestion}
            disabled={currentQuestion === 0}
            className={`flex items-center space-x-3 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 ${
              currentQuestion === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gradient-to-r from-gray-500 to-gray-600 text-white hover:from-gray-600 hover:to-gray-700 shadow-lg hover:shadow-xl transform hover:scale-105'
            }`}
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Previous</span>
          </button>

          {currentQuestion === questions.length - 1 ? (
            <button
              onClick={calculateConstitution}
              disabled={!isAnswered}
              className={`px-12 py-4 rounded-2xl font-bold text-lg transition-all duration-300 ${
                isAnswered
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl transform hover:scale-105'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Complete Discovery
            </button>
          ) : (
            <button
              onClick={nextQuestion}
              disabled={!isAnswered}
              className={`flex items-center space-x-3 px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 ${
                isAnswered
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:from-purple-700 hover:to-pink-700 shadow-lg hover:shadow-xl transform hover:scale-105'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              <span>Next</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}