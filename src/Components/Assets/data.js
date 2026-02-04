//===============================================================//
// React Quiz Questions - State, Props & Fundamentals
//===============================================================//

export const allQuestions = [
  {
    question: "What is React?",
    option1: "A JavaScript library for building user interfaces",
    option2: "A programming language",
    option3: "A database",
    option4: "A CSS framework",
    ans: 1,
  },
  {
    question: "What is JSX?",
    option1: "A database query language",
    option2: "JavaScript XML - syntax extension",
    option3: "A styling library",
    option4: "A testing framework",
    ans: 2,
  },
  {
    question: "What are props in React?",
    option1: "Data passed from parent to child components",
    option2: "CSS styling properties",
    option3: "Database properties",
    option4: "Browser properties",
    ans: 1,
  },
  {
    question: "Can you modify props inside a child component?",
    option1: "Yes, anytime",
    option2: "No, props are read-only",
    option3: "Only with setState",
    option4: "Only in class components",
    ans: 2,
  },
  {
    question: "What is state in React?",
    option1: "Data that changes over time in a component",
    option2: "Static configuration data",
    option3: "CSS styling",
    option4: "HTML attributes",
    ans: 1,
  },
  {
    question: "Which hook is used to manage state in functional components?",
    option1: "useEffect",
    option2: "useContext",
    option3: "useState",
    option4: "useReducer",
    ans: 3,
  },
  {
    question: "What is the correct way to update state in useState?",
    option1: "state = newValue",
    option2: "setState(newValue)",
    option3: "state.update(newValue)",
    option4: "changeState(newValue)",
    ans: 2,
  },
  {
    question: "What is the initial value in useState(0)?",
    option1: "undefined",
    option2: "null",
    option3: "0",
    option4: "empty string",
    ans: 3,
  },
  {
    question: "Can state be passed to child components?",
    option1: "No, never",
    option2: "Yes, as props",
    option3: "Only in class components",
    option4: "Only with useEffect",
    ans: 2,
  },
  {
    question: "What is the difference between state and props?",
    option1: "State is mutable, props are immutable",
    option2: "Props are mutable, state is immutable",
    option3: "They are exactly the same",
    option4: "State is for styling only",
    ans: 1,
  },
  {
    question: "What does a React component return?",
    option1: "A number",
    option2: "JSX elements",
    option3: "A database query",
    option4: "CSS styles",
    ans: 2,
  },
  {
    question: "What are the two main types of React components?",
    option1: "Big and Small",
    option2: "Functional and Class",
    option3: "Static and Dynamic",
    option4: "Parent and Child",
    ans: 2,
  },
  {
    question: "How do you pass data from parent to child?",
    option1: "Using state",
    option2: "Using props",
    option3: "Using CSS",
    option4: "Using HTML",
    ans: 2,
  },
  {
    question: "What happens when state changes in React?",
    option1: "Nothing happens",
    option2: "The component re-renders",
    option3: "The page refreshes",
    option4: "The browser restarts",
    ans: 2,
  },
  {
    question: "What is the Virtual DOM?",
    option1: "A real browser DOM",
    option2: "A lightweight copy of the real DOM in memory",
    option3: "A database",
    option4: "A CSS framework",
    ans: 2,
  },
  {
    question: "Can a child component modify its parent's state directly?",
    option1: "Yes, always",
    option2: "No, only through callback functions passed as props",
    option3: "Yes, using useState",
    option4: "No, never possible",
    ans: 2,
  },
  {
    question: "What does useState return?",
    option1: "A single value",
    option2: "An array with state value and setter function",
    option3: "An object",
    option4: "A string",
    ans: 2,
  },
  {
    question: "What is component composition in React?",
    option1: "Combining multiple components to build UI",
    option2: "Writing CSS",
    option3: "Database design",
    option4: "API integration",
    ans: 1,
  },
  {
    question: "What are props.children in React?",
    option1: "Child components passed between opening and closing tags",
    option2: "CSS classes",
    option3: "State values",
    option4: "API endpoints",
    ans: 1,
  },
  {
    question: "When should you use state vs props?",
    option1: "Use state for data that changes, props for passing data",
    option2: "Use props for data that changes, state for passing data",
    option3: "Always use state",
    option4: "Always use props",
    ans: 1,
  },
];

//===============================================================//
// Get 10 Random Questions
//===============================================================//

export const getRandomQuestions = () => {
  const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, 10);
};

//===============================================================//
// Export Default Data
//===============================================================//

export const data = getRandomQuestions();