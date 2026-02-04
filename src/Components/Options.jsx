import React from 'react';

//===============================================================//

const Options = ({ Quizz, checkAns, optarr }) => {
  
  //===============================================================//
  // Base CSS Classes
  //===============================================================//
  
  const baseClass = "flex items-center w-125 h-17.5 pl-3.75 border-2 border-[#686868] rounded-xl text-[20px] cursor-pointer font-medium gap-3 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:border-purple-400 animate-slideInLeft";

  //===============================================================//
  // Render
  //===============================================================//

  return (
    <ul className="flex flex-col items-center gap-5 my-8">
      
      {/* Option 1 */}
      <li 
        ref={optarr[0]} 
        onClick={(e) => checkAns(e, 1)} 
        className={baseClass}
        style={{ animationDelay: '0.1s' }}
      >
        {Quizz.option1}
      </li>
      
      {/* Option 2 */}
      <li 
        ref={optarr[1]} 
        onClick={(e) => checkAns(e, 2)} 
        className={baseClass}
        style={{ animationDelay: '0.2s' }}
      >
        {Quizz.option2}
      </li>
      
      {/* Option 3 */}
      <li 
        ref={optarr[2]} 
        onClick={(e) => checkAns(e, 3)} 
        className={baseClass}
        style={{ animationDelay: '0.3s' }}
      >
        {Quizz.option3}
      </li>
      
      {/* Option 4 */}
      <li 
        ref={optarr[3]} 
        onClick={(e) => checkAns(e, 4)} 
        className={baseClass}
        style={{ animationDelay: '0.4s' }}
      >
        {Quizz.option4}
      </li>
      
    </ul>
  );
};

export default Options;