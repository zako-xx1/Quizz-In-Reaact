const Question = ({ index, Quizz, timer }) => {
  
  //===============================================================//
  // Timer Color Logic
  //===============================================================//
  
  const getTimerColor = () => {
    if (timer <= 3) return "text-red-500";
    if (timer <= 6) return "text-orange-500";
    return "text-green-500";
  };

  //===============================================================//
  // Render
  //===============================================================//

  return (
    <div className="animate-slideDown">
      
      {/* Header with Title and Timer */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent animate-pulse">
          React Quiz
        </h1>
        
        <div className={`text-5xl font-bold ${getTimerColor()} animate-bounce`}>
          {timer}s
        </div>
      </div>
      
      {/* Divider */}
      <hr className="h-1 border-none bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 rounded-full mb-10" />
      
      {/* Question Text */}
      <h2 className="text-2xl font-medium place-self-start mb-8 animate-fadeIn leading-relaxed">
        {index + 1}. {Quizz.question}
      </h2>
      
    </div>
  );
};

export default Question;