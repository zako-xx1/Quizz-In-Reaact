const Button = ({ data, index, nextQuizz, lock }) => {
  
  //===============================================================//
  // Render
  //===============================================================//
  
  return (
    <div className="flex flex-col items-center gap-6 mt-8 mb-4 animate-fadeIn">
      
      {/* Next/Finish Button */}
      <button 
        onClick={nextQuizz}
        disabled={!lock}
        className={`text-2xl font-medium rounded-xl cursor-pointer w-62.5 h-16.25 transition-all duration-300 transform ${
          lock 
            ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:scale-110 hover:shadow-xl' 
            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
        }`}
      >
        {index === data.length - 1 ? 'Finish' : 'Next'}
      </button>
      
      {/* Question Counter */}
      <div className="text-[20px] font-medium text-gray-600">
        Question {index + 1} of {data.length}
      </div>
      
    </div>
  );
};

export default Button;