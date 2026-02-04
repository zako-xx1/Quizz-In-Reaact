import React from 'react';

//===============================================================//

const Result = ({ score, totalQuestions, resetQuiz }) => {
  
  //===============================================================//
  // Calculate Percentage
  //===============================================================//
  
  const percentage = Math.round((score / totalQuestions) * 100);

  //===============================================================//
  // Get Performance Message
  //===============================================================//

  const getPerformanceMessage = () => {
    if (percentage >= 80) {
      return {
        emoji: "🌟",
        text: "Excellent!",
        color: "text-green-600"
      };
    } else if (percentage >= 60) {
      return {
        emoji: "👍",
        text: "Good Job!",
        color: "text-blue-600"
      };
    } else if (percentage >= 40) {
      return {
        emoji: "📚",
        text: "Not Bad!",
        color: "text-orange-600"
      };
    } else {
      return {
        emoji: "💪",
        text: "Keep Practicing!",
        color: "text-red-600"
      };
    }
  };

  const performance = getPerformanceMessage();

  //===============================================================//
  // Render
  //===============================================================//

  return (
    <div className="flex flex-col items-center gap-12 py-14 animate-scaleIn">
      
      {/* Title */}
      <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent animate-bounce">
        Quiz Completed! 🎉
      </h1>
      
      {/* Divider */}
      <hr className="h-1 w-full border-none bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 rounded-full" />
      
      {/* Score Section */}
      <div className="flex flex-col items-center gap-10 animate-fadeIn">
        
        <h2 className="text-4xl font-semibold text-gray-700 mb-4">
          Your Score
        </h2>
        
        <div className="flex flex-col items-center gap-6">
          
          {/* Score Display */}
          <div className="text-8xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent animate-pulse">
            {score} / {totalQuestions}
          </div>
          
          {/* Percentage Badge */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-4 rounded-2xl shadow-lg">
            <p className="text-5xl font-bold">{percentage}%</p>
          </div>
          
        </div>
        
      </div>

      {/* Performance Message */}
      <div className="text-2xl text-center mt-6 animate-slideUp">
        
        <div className="flex flex-col items-center gap-4">
          
          <span className="text-7xl animate-bounce">
            {performance.emoji}
          </span>
          
          <p className={`${performance.color} font-bold text-3xl`}>
            {performance.text}
          </p>
          
        </div>
        
      </div>

      {/* Play Again Button */}
      <button 
        onClick={resetQuiz}
        className="mt-8 text-2xl font-medium rounded-xl px-14 py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:scale-110 hover:shadow-2xl transition-all duration-300 transform animate-fadeIn"
      >
        🔄 Play Again
      </button>
      
    </div>
  );
};

export default Result;