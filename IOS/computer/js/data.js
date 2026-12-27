/* ==========================================================================
   data.js — Source material extracted from the teacher's files
   --------------------------------------------------------------------------
   Sources (never modified on disk):
   • Worksheet/worksheet no 2 - Answer.pdf   → questionBank.worksheet
   • Code/G 12 Practical revision.pdf        → questionBank.practicalCodes
   • old chapter test/page1.jpg, page2.jpg   → style reference only (SOURCE_META.oldTest)

   The original teacher material lives in `worksheetSource` and `practicalCodes`.
   Generated exam papers live separately in `examModels`.
   ========================================================================== */

const SOURCE_META = {
  worksheet: {
    title: "Worksheet 2 – Answer",
    school: "Al-Anjal Private Schools",
    stage: "G12",
    subject: "Computer Science",
    week: "16",
    worksheet: "2",
    date: "13/12/2026",
    fileName: "Worksheet/worksheet no 2 - Answer.pdf",
    pages: 2
  },
  practical: {
    title: "G 12 Practical revision",
    subtitle: "Practical Worksheet — 1st semester revision",
    stage: "G 12",
    subject: "Python",
    week: "16",
    date: "13/12/2026",
    teacher: "Mr. Ayman Ashour",
    supervisor: "Mr. Hesham Yassin",
    fileName: "Code/G 12 Practical revision.pdf",
    pages: 4
  },
  oldTest: {
    title: "Chapter test 2 – Computer science (Python)",
    school: "Al-Anjal Private Schools",
    grade: "Grade 12 – Model A",
    fileNames: ["old chapter test/page1.jpg", "old chapter test/page2.jpg"],
    note: "Used only to analyse the teacher's examination style. It is not treated as a learning worksheet."
  }
};

/* ==========================================================================
   WORKSHEET 2 — 26 answer parts / 22 cards
   10 True-or-False + 7 Complete + 4 Write-a-line-of-code + 5 Matching pairs
   ========================================================================== */

const worksheetSource = [
  /* ------------------------- First Question: True / False --------------- */
  {
    id: "ws-tf-1",
    number: 1,
    category: "tf",
    categoryLabel: "First Question — Put (✓) or (✗)",
    originalQuestion: "The python is considered as a high-level programming language",
    sourceSentence: "The python is considered as a high-level programming language",
    prompt: "The python is considered as a high-level programming language",
    answer: true,
    originalAnswer: "(✓)",
    accepted: ["true", "t", "yes", "correct", "✓", "√"],
    explanation: "Python is a high-level programming language. High-level languages use words and symbols that humans can read easily, and they are translated for the computer.",
    keywords: ["python", "high-level programming language"],
    why: "The statement says Python is a high-level programming language, which is correct.",
    tip: "Python = high-level, easy-to-read language.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — First Question, item 1",
    relatedCodeId: null
  },
  {
    id: "ws-tf-2",
    number: 2,
    category: "tf",
    categoryLabel: "First Question — Put (✓) or (✗)",
    originalQuestion: "The function print( ) used to display the information on the screen",
    sourceSentence: "The function print( ) used to display the information on the screen",
    prompt: "The function print( ) used to display the information on the screen",
    answer: true,
    originalAnswer: "(✓)",
    accepted: ["true", "t", "yes", "correct", "✓", "√"],
    explanation: "print( ) is the output function in Python. It shows values, words, or results on the screen.",
    keywords: ["print( )", "display", "screen"],
    why: "Showing information on the screen is exactly what print( ) does.",
    tip: "print = show on screen. input = take from the user.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — First Question, item 2",
    relatedCodeId: "pc-1"
  },
  {
    id: "ws-tf-3",
    number: 3,
    category: "tf",
    categoryLabel: "First Question — Put (✓) or (✗)",
    originalQuestion: "We can use any text editor like word to interpret the python code",
    sourceSentence: "We can use any text editor like word to interpret the python code",
    prompt: "We can use any text editor like word to interpret the python code",
    answer: false,
    originalAnswer: "(✗)",
    accepted: ["false", "f", "no", "wrong", "incorrect", "✗", "×", "x"],
    explanation: "Microsoft Word is a word processor, not a Python interpreter. To interpret (run) Python code you need a Python interpreter or an IDE such as IDLE or MU. You can type code in many text editors, but typing is not the same as interpreting.",
    keywords: ["text editor", "word", "interpret", "python code"],
    why: "The statement is wrong because Word cannot interpret Python code. The corrected idea: we need a Python interpreter or IDE to run Python code.",
    tip: "Word writes documents; a Python interpreter runs Python.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — First Question, item 3",
    relatedCodeId: null
  },
  {
    id: "ws-tf-4",
    number: 4,
    category: "tf",
    categoryLabel: "First Question — Put (✓) or (✗)",
    originalQuestion: "The user can enter values while running the program through input() function",
    sourceSentence: "The user can enter values while running the program through input() function",
    prompt: "The user can enter values while running the program through input() function",
    answer: true,
    originalAnswer: "(✓)",
    accepted: ["true", "t", "yes", "correct", "✓", "√"],
    explanation: "The input() function waits for the user to type a value while the program is running and gives that value to the program.",
    keywords: ["user", "enter values", "input() function"],
    why: "Receiving values from the user during program execution is the job of input().",
    tip: "input() = ask the user while the program runs.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — First Question, item 4",
    relatedCodeId: "pc-5"
  },
  {
    id: "ws-tf-5",
    number: 5,
    category: "tf",
    categoryLabel: "First Question — Put (✓) or (✗)",
    originalQuestion: "We use For loop to iterate instructions for specific number of times",
    sourceSentence: "We use For loop to iterate instructions for specific number of times",
    prompt: "We use For loop to iterate instructions for specific number of times",
    answer: true,
    originalAnswer: "(✓)",
    accepted: ["true", "t", "yes", "correct", "✓", "√"],
    explanation: "A For loop repeats (iterates) a block of instructions a specific number of times. The number of repetitions is usually controlled by range( ).",
    keywords: ["For loop", "iterate", "specific number of times"],
    why: "Repeating instructions a fixed number of times is the main use of a For loop.",
    tip: "For loop = count-controlled repetition.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — First Question, item 5",
    relatedCodeId: "pc-1"
  },
  {
    id: "ws-tf-6",
    number: 6,
    category: "tf",
    categoryLabel: "First Question — Put (✓) or (✗)",
    originalQuestion: "The list could contain different values like strings and numbers",
    sourceSentence: "The list could contain different values like strings and numbers",
    prompt: "The list could contain different values like strings and numbers",
    answer: true,
    originalAnswer: "(✓)",
    accepted: ["true", "t", "yes", "correct", "✓", "√"],
    explanation: "A Python list can store more than one value, and the values do not have to be the same type. For example, [\"Ali\", 17, 9.5] contains a string, an integer, and a decimal number.",
    keywords: ["list", "different values", "strings", "numbers"],
    why: "Python lists can hold mixed types, so the statement is correct.",
    tip: "A list is a flexible container: [ ] can hold words and numbers together.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — First Question, item 6",
    relatedCodeId: "pc-4"
  },
  {
    id: "ws-tf-7",
    number: 7,
    category: "tf",
    categoryLabel: "First Question — Put (✓) or (✗)",
    originalQuestion: "We use the function (float) to enter decimal numbers",
    sourceSentence: "We use the function (float) to enter decimal numbers",
    prompt: "We use the function (float) to enter decimal numbers",
    answer: true,
    originalAnswer: "(✓)",
    accepted: ["true", "t", "yes", "correct", "✓", "√"],
    explanation: "float( ) converts a value to a floating-point number, which is a number with a decimal part such as 3.14. In the worksheet, float is the function connected with decimal numbers.",
    keywords: ["function (float)", "decimal numbers"],
    why: "float is the data type and function used for numbers that have decimals.",
    tip: "float = decimal number (think of a number with a point).",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — First Question, item 7",
    relatedCodeId: null
  },
  {
    id: "ws-tf-8",
    number: 8,
    category: "tf",
    categoryLabel: "First Question — Put (✓) or (✗)",
    originalQuestion: "If statement is used to test a condition to execute appropriate instructions",
    sourceSentence: "If statement is used to test a condition to execute appropriate instructions",
    prompt: "If statement is used to test a condition to execute appropriate instructions",
    answer: true,
    originalAnswer: "(✓)",
    accepted: ["true", "t", "yes", "correct", "✓", "√"],
    explanation: "An if statement checks (tests) a condition. If the condition is true, the instructions inside the if block are executed; if it is false, they are skipped.",
    keywords: ["If statement", "test a condition", "appropriate instructions"],
    why: "Testing a condition and deciding which instructions to run is the purpose of if.",
    tip: "if = make a decision.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — First Question, item 8",
    relatedCodeId: null
  },
  {
    id: "ws-tf-9",
    number: 9,
    category: "tf",
    categoryLabel: "First Question — Put (✓) or (✗)",
    originalQuestion: "The turtle library used for making calculations in python",
    sourceSentence: "The turtle library used for making calculations in python",
    prompt: "The turtle library used for making calculations in python",
    answer: false,
    originalAnswer: "(✗)",
    accepted: ["false", "f", "no", "wrong", "incorrect", "✗", "×", "x"],
    explanation: "The turtle library is used for turtle graphics — drawing shapes and lines in Python. It is not the library used for making calculations. The correct idea is: the turtle library is used to draw shapes inside Python.",
    keywords: ["turtle library", "making calculations"],
    why: "The statement is wrong because turtle is a drawing library, not a calculation library.",
    tip: "turtle = drawing. Do not connect turtle with calculations.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — First Question, item 9",
    relatedCodeId: "pc-3"
  },
  {
    id: "ws-tf-10",
    number: 10,
    category: "tf",
    categoryLabel: "First Question — Put (✓) or (✗)",
    originalQuestion: "The function left (90) used to turn the turtle 90 degree to the right",
    sourceSentence: "The function left (90) used to turn the turtle 90 degree to the right",
    prompt: "The function left (90) used to turn the turtle 90 degree to the right",
    answer: false,
    originalAnswer: "(✗)",
    accepted: ["false", "f", "no", "wrong", "incorrect", "✗", "×", "x"],
    explanation: "left(90) turns the turtle 90 degrees to the left, not to the right. To turn right you use right(90).",
    keywords: ["left (90)", "turn", "90 degree", "right"],
    why: "The statement is wrong because the function name and the direction do not match: left(90) turns left.",
    tip: "left turns left, right turns right. The number is the angle.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — First Question, item 10",
    relatedCodeId: "pc-3"
  },

  /* ------------------- Second Question: Complete / choose ----------------- */
  {
    id: "ws-comp-1",
    number: 1,
    category: "complete",
    categoryLabel: "Second Question — Choose the correct answer from the brackets",
    originalQuestion: "________ the function used to receive inputs from the user.",
    sourceSentence: "input( ) the function used to receive inputs from the user.",
    prompt: "________ the function used to receive inputs from the user.",
    answer: "input( )",
    originalAnswer: "input( )",
    accepted: ["input( )", "input()", "input", "input function", "the input() function"],
    keywords: ["input( )", "receive inputs", "user"],
    explanation: "input( ) is the function that receives (reads) inputs from the user. The word bank for this question is: ( == – turtle – import – input( ) – % – if – list ).",
    why: "The sentence describes the job of input( ): it receives inputs from the user.",
    tip: "input = put IN by the user. print = show OUT on the screen.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — Second Question, item 1",
    relatedCodeId: "pc-5"
  },
  {
    id: "ws-comp-2",
    number: 2,
    category: "complete",
    categoryLabel: "Second Question — Choose the correct answer from the brackets",
    originalQuestion: "The symbol ________ is used to get the remainder of a division",
    sourceSentence: "The symbol % is used to get the remainder of a division",
    prompt: "The symbol ________ is used to get the remainder of a division",
    answer: "%",
    originalAnswer: "%",
    accepted: ["%"],
    keywords: ["symbol %", "remainder", "division"],
    explanation: "The % operator is called the modulo (remainder) operator. It gives what is left over after a division. Example: 7 % 3 gives 1, because 7 ÷ 3 is 2 remainder 1.",
    why: "% returns the remainder, so the symbol that completes the sentence is %.",
    tip: "% = remainder (what is left over).",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — Second Question, item 2",
    relatedCodeId: null
  },
  {
    id: "ws-comp-3",
    number: 3,
    category: "complete",
    categoryLabel: "Second Question — Choose the correct answer from the brackets",
    originalQuestion: "The ________ statement is used to evaluate a condition whether it is true or false to execute instructions",
    sourceSentence: "The if statement is used to evaluate a condition whether it is true or false to execute instructions",
    prompt: "The ________ statement is used to evaluate a condition whether it is true or false to execute instructions",
    answer: "if",
    originalAnswer: "if",
    accepted: ["if"],
    keywords: ["if statement", "evaluate a condition", "true or false", "execute instructions"],
    explanation: "The if statement evaluates a condition as true or false. When the condition is true, the instructions inside the if block are executed.",
    why: "Evaluating a condition to decide whether instructions run is the definition of the if statement.",
    tip: "if = test a condition and decide.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — Second Question, item 3",
    relatedCodeId: null
  },
  {
    id: "ws-comp-4",
    number: 4,
    category: "complete",
    categoryLabel: "Second Question — Choose the correct answer from the brackets",
    originalQuestion: "________ it is one of the comparison operators and it means equal",
    sourceSentence: "== it is one of the comparison operators and it means equal",
    prompt: "________ it is one of the comparison operators and it means equal",
    answer: "==",
    originalAnswer: "==",
    accepted: ["=="],
    keywords: ["==", "comparison operators", "equal"],
    explanation: "== is the equality comparison operator. It checks whether two values are equal. Do not confuse it with =, which is used to assign a value.",
    why: "The statement defines == as the comparison operator that means equal.",
    tip: "One = assigns a value. Two == compare two values.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — Second Question, item 4",
    relatedCodeId: null
  },
  {
    id: "ws-comp-5",
    number: 5,
    category: "complete",
    categoryLabel: "Second Question — Choose the correct answer from the brackets",
    originalQuestion: "________ library used to draw shapes inside python",
    sourceSentence: "turtle library used to draw shapes inside python",
    prompt: "________ library used to draw shapes inside python",
    answer: "turtle",
    originalAnswer: "turtle",
    accepted: ["turtle"],
    keywords: ["turtle library", "draw shapes", "python"],
    explanation: "The turtle library is the drawing library in Python. It lets you move a turtle with commands like forward( ), right( ), and left( ) to draw shapes.",
    why: "Drawing shapes inside Python is done with the turtle library.",
    tip: "turtle = drawing shapes.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — Second Question, item 5",
    relatedCodeId: "pc-3"
  },
  {
    id: "ws-comp-6",
    number: 6,
    category: "complete",
    categoryLabel: "Second Question — Choose the correct answer from the brackets",
    originalQuestion: "________ command used to import all the functions inside turtle library",
    sourceSentence: "import command used to import all the functions inside turtle library",
    prompt: "________ command used to import all the functions inside turtle library",
    answer: "import",
    originalAnswer: "import",
    accepted: ["import"],
    keywords: ["import command", "import all the functions", "turtle library"],
    explanation: "The import command brings functions from a library into your program. The full line from the worksheet is: from turtle import *. The import keyword is the answer to this blank.",
    why: "The sentence names the command that imports functions from a library — import.",
    tip: "import = bring functions in. from turtle import * brings ALL turtle functions.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — Second Question, item 6",
    relatedCodeId: "pc-3"
  },
  {
    id: "ws-comp-7",
    number: 7,
    category: "complete",
    categoryLabel: "Second Question — Choose the correct answer from the brackets",
    originalQuestion: "________ it is one of the data types that can store more than one value inside",
    sourceSentence: "list it is one of the data types that can store more than one value inside",
    prompt: "________ it is one of the data types that can store more than one value inside",
    answer: "list",
    originalAnswer: "list",
    accepted: ["list"],
    keywords: ["list", "data types", "store more than one value"],
    explanation: "A list is a Python data type that can store more than one value inside square brackets, for example my_list = [6, 8, 7, 9].",
    why: "Among the word-bank choices, list is the data type that stores multiple values.",
    tip: "list = many values inside [ ].",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — Second Question, item 7",
    relatedCodeId: "pc-4"
  },

  /* ------------------- Third Question: Write a line of code ------------- */
  {
    id: "ws-code-1",
    number: 1,
    category: "code",
    categoryLabel: "Third Question — Write a line of code in Python",
    originalQuestion: "Write a code that import all the functions of the turtle library",
    sourceSentence: "from turtle import *",
    prompt: "Write a code that import all the functions of the turtle library",
    answer: "from turtle import *",
    originalAnswer: "from turtle import *",
    keywords: ["from", "turtle", "import", "*"],
    explanation: "This line imports every function from the turtle library. The star * means all. After this line you can call forward( ), left( ), right( ), penup( ), and pendown( ) directly.",
    why: "from turtle import * is the exact line that brings all turtle functions into the program.",
    tip: "from [library] import * = use everything in that library.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — Third Question, item 1",
    relatedCodeId: "pc-3"
  },
  {
    id: "ws-code-2",
    number: 2,
    category: "code",
    categoryLabel: "Third Question — Write a line of code in Python",
    originalQuestion: "Write a code that move the turtle 200 steps and turn left with 120 degrees",
    sourceSentence: "forward(200)\nleft(120)",
    prompt: "Write a code that move the turtle 200 steps and turn left with 120 degrees",
    answer: "forward(200)\nleft(120)",
    originalAnswer: "forward(200)\nleft(120)",
    keywords: ["forward(200)", "left(120)", "steps", "degrees"],
    explanation: "forward(200) moves the turtle 200 steps in the direction it is facing. left(120) then turns the turtle 120 degrees to the left. Write them in the same order as the question: move first, then turn.",
    why: "forward is the movement command and left is the turning command; 200 and 120 are the required values.",
    tip: "Move with forward( ), turn with left( ). The first line moves, the second line turns.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — Third Question, item 2",
    relatedCodeId: "pc-3"
  },
  {
    id: "ws-code-3",
    number: 3,
    category: "code",
    categoryLabel: "Third Question — Write a line of code in Python",
    originalQuestion: "Declare a list named my_list and store these values inside ( 6,8,7,9)",
    sourceSentence: "my_list=[6,8,7,9]",
    prompt: "Declare a list named my_list and store these values inside ( 6,8,7,9)",
    answer: "my_list=[6,8,7,9]",
    originalAnswer: "my_list=[6,8,7,9]",
    keywords: ["my_list", "=", "[6,8,7,9]", "square brackets"],
    explanation: "The variable name is my_list. The equals sign = assigns the list to it, and square brackets [ ] hold the values 6, 8, 7, 9 separated by commas, in the same order.",
    why: "my_list=[6,8,7,9] declares the list with the requested name and values.",
    tip: "name = [value1,value2,value3,value4]. Keep the values in the given order.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — Third Question, item 3",
    relatedCodeId: "pc-4"
  },
  {
    id: "ws-code-4",
    number: 4,
    category: "code",
    categoryLabel: "Third Question — Write a line of code in Python",
    originalQuestion: "Write a code to sort the previous list and print it",
    sourceSentence: "my_list.sort()\nprint(my_list)",
    prompt: "Write a code to sort the previous list and print it",
    answer: "my_list.sort()\nprint(my_list)",
    originalAnswer: "my_list.sort()\nprint(my_list)",
    keywords: ["my_list.sort()", "print(my_list)", "sort", "print"],
    explanation: "my_list.sort() sorts the list in ascending order and changes the list itself. Then print(my_list) displays the sorted list. For the previous list [6, 8, 7, 9] the printed result is [6, 7, 8, 9].",
    why: "sort( ) is the list method that sorts, and print( ) displays the result; both are needed.",
    tip: "sort first, print second. Use the same list name my_list in both lines.",
    difficulty: "Medium",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — Third Question, item 4",
    relatedCodeId: "pc-4"
  },

  /* ------------------- Fourth Question: Match column A with B ----------- */
  {
    id: "ws-match-1",
    number: 1,
    category: "match",
    categoryLabel: "Fourth Question — Match column A with column B",
    originalQuestion: "Match column A with column B: 1. list.remove( )",
    sourceSentence: "1. list.remove( ) → c → C. remove an element from the list",
    prompt: "Which description in column B matches: list.remove( ) ?",
    left: "list.remove( )",
    letter: "c",
    rightLetter: "C",
    right: "remove an element from the list",
    answer: "c — C. remove an element from the list",
    originalAnswer: "c",
    accepted: ["c", "c.", "remove an element from the list"],
    keywords: ["list.remove( )", "remove an element", "list"],
    explanation: "list.remove(value) removes an element from a list. For example, if x = [8, 9, 15, 9], then x.remove(15) gives [8, 9, 9].",
    why: "remove takes an element out of the list, which matches description C.",
    tip: "remove = take out. (You must give the value to remove.)",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — Fourth Question, item 1",
    relatedCodeId: "pc-4"
  },
  {
    id: "ws-match-2",
    number: 2,
    category: "match",
    categoryLabel: "Fourth Question — Match column A with column B",
    originalQuestion: "Match column A with column B: 2. Max(list)",
    sourceSentence: "2. Max(list) → e → E. get the maximum value in a list",
    prompt: "Which description in column B matches: Max(list) ?",
    left: "Max(list)",
    letter: "e",
    rightLetter: "E",
    right: "get the maximum value in a list",
    answer: "e — E. get the maximum value in a list",
    originalAnswer: "e",
    accepted: ["e", "e.", "get the maximum value in a list"],
    keywords: ["Max(list)", "maximum value", "list"],
    explanation: "Max(list) gets the largest value inside a list. For example, Max([6, 8, 7, 9]) gives 9. The worksheet writes Max with a capital M; in real Python code the built-in is written max(list).",
    why: "Max means the largest value, which matches description E.",
    tip: "Max = biggest value. In actual Python the built-in is max(list) (lowercase).",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — Fourth Question, item 2",
    relatedCodeId: "pc-9"
  },
  {
    id: "ws-match-3",
    number: 3,
    category: "match",
    categoryLabel: "Fourth Question — Match column A with column B",
    originalQuestion: "Match column A with column B: 3. list.append( )",
    sourceSentence: "3. list.append( ) → a → A. add a new element to the list",
    prompt: "Which description in column B matches: list.append( ) ?",
    left: "list.append( )",
    letter: "a",
    rightLetter: "A",
    right: "add a new element to the list",
    answer: "a — A. add a new element to the list",
    originalAnswer: "a",
    accepted: ["a", "a.", "add a new element to the list"],
    keywords: ["list.append( )", "add a new element", "list"],
    explanation: "list.append(value) adds a new element to the end of a list. For example, x = [8, 9, 15, 9]; x.append(200) gives [8, 9, 15, 9, 200].",
    why: "append adds an element, which matches description A.",
    tip: "append = add to the end of the list.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — Fourth Question, item 3",
    relatedCodeId: "pc-4"
  },
  {
    id: "ws-match-4",
    number: 4,
    category: "match",
    categoryLabel: "Fourth Question — Match column A with column B",
    originalQuestion: "Match column A with column B: 4. penup( )",
    sourceSentence: "4. penup( ) → b → B. moving the turtle without drawing a line",
    prompt: "Which description in column B matches: penup( ) ?",
    left: "penup( )",
    letter: "b",
    rightLetter: "B",
    right: "moving the turtle without drawing a line",
    answer: "b — B. moving the turtle without drawing a line",
    originalAnswer: "b",
    accepted: ["b", "b.", "moving the turtle without drawing a line"],
    keywords: ["penup( )", "without drawing a line", "turtle"],
    explanation: "penup( ) lifts the turtle's pen off the drawing area. When the turtle moves after penup( ), it does not draw a line.",
    why: "pen up means the pen is not touching the paper, so moving draws nothing — description B.",
    tip: "pen UP = pen lifted = no line.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — Fourth Question, item 4",
    relatedCodeId: "pc-3"
  },
  {
    id: "ws-match-5",
    number: 5,
    category: "match",
    categoryLabel: "Fourth Question — Match column A with column B",
    originalQuestion: "Match column A with column B: 5. Pendown( )",
    sourceSentence: "5. Pendown( ) → d → D. moving the turtle with drawing a line",
    prompt: "Which description in column B matches: Pendown( ) ?",
    left: "Pendown( )",
    letter: "d",
    rightLetter: "D",
    right: "moving the turtle with drawing a line",
    answer: "d — D. moving the turtle with drawing a line",
    originalAnswer: "d",
    accepted: ["d", "d.", "moving the turtle with drawing a line"],
    keywords: ["Pendown( )", "with drawing a line", "turtle"],
    explanation: "pendown( ) puts the turtle's pen back down on the drawing area. When the turtle moves after pendown( ), it draws a line.",
    why: "pen down means the pen touches the paper, so moving draws a line — description D.",
    tip: "pen DOWN = pen touches paper = draws a line.",
    difficulty: "Easy",
    sourceType: "EXACT",
    sourceRef: "Worksheet 2 — Fourth Question, item 5",
    relatedCodeId: "pc-3"
  }
];

/* ==========================================================================
   PRACTICAL REVISION — ALL 9 CODES (exact original code preserved)
   Stage 1 = codes 1–4, Stage 2 = codes 5–9
   ========================================================================== */

const practicalCodes = [
  /* ------------------------------- CODE 1 ------------------------------- */
  {
    id: "pc-1",
    index: 1,
    stage: 1,
    programLabel: "Program number 1",
    title: "Print numbers 5 to 20 with step 2 (For loop)",
    originalPrompt: "Write a program to print the numbers from 5 to 20 with step 2 using For loop",
    displayPrompt: "Program number 1: Write a program to print the numbers from 5 to 20 with step 2 using For loop",
    sourcePage: 1,
    code: "for i in range(5,10,2):\n    print(i)",
    whatItDoes: "A For loop repeats the print(i) line for every number produced by range(5,10,2). range(5,10,2) starts at 5, stops before 10, and moves in steps of 2, so i takes the values 5, 7, and 9. Each value is printed on its own line.",
    lineByLine: [
      { line: "for i in range(5,10,2):", text: "Starts a For loop. The variable i takes each value generated by range(5,10,2). The colon : at the end opens the loop body." },
      { line: "    print(i)", text: "This is the loop body. It is indented by 4 spaces. print(i) displays the current value of i on the screen." }
    ],
    commands: [
      { term: "for i in range(...):", meaning: "Repeat the indented block once for every number produced by range( )." },
      { term: "range(start, stop, step)", meaning: "Generates numbers starting at start, stopping before stop, increasing by step. Here: start 5, stop 10 (not included), step 2 → 5, 7, 9." },
      { term: "print(i)", meaning: "Displays the current value of i on a new line." }
    ],
    syntax: [
      "A For loop line ends with a colon (:).",
      "The loop body must be indented — the PDF uses 4 spaces.",
      "range(5,10,2) has three arguments separated by commas: start, stop, step.",
      "The stop value (10) is NOT included."
    ],
    memorize: [
      "for i in range(5,10,2):",
      "    print(i)",
      "Three numbers are printed: 5, 7, 9.",
      "Colon at the end of the for line; body indented 4 spaces."
    ],
    mistakes: [
      "Forgetting the colon : at the end of the for line.",
      "Forgetting to indent print(i) — Python gives an IndentationError.",
      "Writing print(i) outside the loop, so only the last value would print.",
      "Changing the step or the start value.",
      "Note: the prompt says “from 5 to 20”, but the PDF code uses range(5,10,2); memorize the PDF code exactly."
    ],
    teacherNote: "Prompt / code difference: the question says “from 5 to 20”, but the code printed in the teacher's PDF is exactly range(5,10,2). This site keeps the PDF code unchanged. With the PDF code the output is 5, 7, 9. If the range were range(5,21,2), the output would be 5, 7, 9, 11, 13, 15, 17, 19.",
    example: {
      title: "Output of the PDF code",
      content: "5\n7\n9",
      note: "Each number is printed on its own line because print( ) adds a new line."
    },
    relatedWorksheetIds: ["ws-tf-5", "ws-tf-2", "ws-comp-1"]
  },

  /* ------------------------------- CODE 2 ------------------------------- */
  {
    id: "pc-2",
    index: 2,
    stage: 1,
    programLabel: "Program number 2",
    title: "Print even numbers from 20 to 2 (For loop)",
    originalPrompt: "Write a program to print the even numbers from 20 to 2 with For loop",
    displayPrompt: "Program number 2: Write a program to print the even numbers from 20 to 2 with For loop",
    sourcePage: 1,
    code: "for i in range(20,0,-2):\n    print(i)",
    whatItDoes: "A For loop counts DOWN from 20 to 2 in steps of -2. The negative step makes range( ) go backwards. i takes 20, 18, 16, 14, 12, 10, 8, 6, 4, 2 and each value is printed on its own line. The stop value 0 is not included.",
    lineByLine: [
      { line: "for i in range(20,0,-2):", text: "Starts a For loop that counts down. start = 20, stop = 0 (excluded), step = -2. The colon : opens the loop body." },
      { line: "    print(i)", text: "Indented 4 spaces. Prints the current even number i on its own line." }
    ],
    commands: [
      { term: "range(20,0,-2)", meaning: "Generates 20, 18, 16, 14, 12, 10, 8, 6, 4, 2. A negative step means count backwards." },
      { term: "print(i)", meaning: "Displays each number on a new line." }
    ],
    syntax: [
      "range(start, stop, step): start 20, stop 0, step -2.",
      "A negative step is required when counting down.",
      "The stop value (0) is not included; the last printed value is 2.",
      "The loop body is indented 4 spaces."
    ],
    memorize: [
      "for i in range(20,0,-2):",
      "    print(i)",
      "Negative step -2 counts down.",
      "Output: 20 18 16 14 12 10 8 6 4 2 (10 numbers)."
    ],
    mistakes: [
      "Using a positive step (range(20,0,2)) — this produces no numbers.",
      "Using stop = 2 (range(20,2,-2)) — this stops at 4 and misses 2. The PDF uses stop = 0.",
      "Forgetting the minus sign before 2.",
      "Forgetting the colon or the indentation.",
      "Printing 0 as well — 0 is not part of the sequence and the stop is excluded."
    ],
    teacherNote: null,
    example: {
      title: "Output",
      content: "20\n18\n16\n14\n12\n10\n8\n6\n4\n2",
      note: "Ten even numbers, each on a new line."
    },
    relatedWorksheetIds: ["ws-tf-5"]
  },

  /* ------------------------------- CODE 3 ------------------------------- */
  {
    id: "pc-3",
    index: 3,
    stage: 1,
    programLabel: "Program number 3",
    title: "Draw 3 squares side by side (turtle)",
    originalPrompt: "Using turtle library draw 3 squares with length 50 beside each other",
    displayPrompt: "Program number 3: Using turtle library draw 3 squares with length 50 beside each other",
    sourcePage: 2,
    code: "from turtle import *\nfor i in range(3):\n    for j in range(4):\n        forward(50)\n        right(90)\n    penup()\n    forward(55)\n    pendown()",
    whatItDoes: "The program imports all turtle functions. The outer loop runs 3 times, once for each square. Inside it, the inner loop runs 4 times to draw the 4 sides: forward(50) draws a side of length 50 and right(90) turns the turtle 90 degrees to the right for the next side (4 × 90 = 360 degrees, so the turtle returns to its starting direction). After each square, penup( ) lifts the pen, forward(55) moves the turtle 55 steps to the right without drawing (leaving a 5-step gap after the 50-step square), and pendown( ) puts the pen back down so the next square is drawn.",
    lineByLine: [
      { line: "from turtle import *", text: "Imports all functions and names from the turtle library so forward( ), right( ), penup( ), and pendown( ) can be used directly." },
      { line: "for i in range(3):", text: "Outer loop: repeats 3 times, once for each of the 3 squares. Its body is indented 4 spaces." },
      { line: "    for j in range(4):", text: "Inner loop: repeats 4 times, once for each side of one square. Its body is indented 8 spaces." },
      { line: "        forward(50)", text: "Moves the turtle forward 50 steps, drawing one side of the square." },
      { line: "        right(90)", text: "Turns the turtle 90 degrees to the right. After 4 turns the turtle has turned 360° and faces its original direction." },
      { line: "    penup()", text: "After the inner loop finishes (one whole square is complete), lifts the pen. Indented 4 spaces, so it belongs to the outer loop, not the inner loop." },
      { line: "    forward(55)", text: "Moves the turtle 55 steps to the right without drawing, leaving a 5-step gap before the next square." },
      { line: "    pendown()", text: "Puts the pen down again so the next square will be drawn. Still inside the outer loop, indented 4 spaces." }
    ],
    commands: [
      { term: "from turtle import *", meaning: "Imports all turtle functions." },
      { term: "for i in range(3):", meaning: "Outer loop — repeats the square-drawing block 3 times." },
      { term: "for j in range(4):", meaning: "Inner loop — repeats the side-drawing block 4 times." },
      { term: "forward(50)", meaning: "Draws a side 50 steps long." },
      { term: "right(90)", meaning: "Turns the turtle 90 degrees to the right (a square corner)." },
      { term: "penup()", meaning: "Lifts the pen — moving now does not draw." },
      { term: "forward(55)", meaning: "Moves 55 steps right without drawing (50 for the square width + 5 gap)." },
      { term: "pendown()", meaning: "Puts the pen down — moving now draws again." }
    ],
    syntax: [
      "Outer loop body is indented 4 spaces; inner loop body is indented 8 spaces.",
      "penup( ), forward(55), and pendown( ) are indented 4 spaces — inside the outer loop, after the inner loop.",
      "right(90) is called inside the inner loop, so it repeats 4 times per square.",
      "from turtle import * uses a star * to mean all functions."
    ],
    memorize: [
      "Outer loop: 3 squares → range(3).",
      "Inner loop: 4 sides → range(4).",
      "Side: forward(50); corner: right(90).",
      "After each square: penup() → forward(55) → pendown().",
      "Indentation levels: 4 spaces for outer-loop lines, 8 spaces for inner-loop lines."
    ],
    mistakes: [
      "Putting penup( ) inside the inner loop — the pen would lift after every side and the square would not be drawn properly.",
      "Putting penup( ), forward(55), pendown( ) outside the outer loop — the turtle would only move once and the squares would overlap.",
      "Swapping the loop counts (range(4) outside and range(3) inside).",
      "Forgetting pendown( ) — the next squares would not be drawn.",
      "Using forward(50) after penup( ) — the squares would touch instead of having a gap (the PDF uses 55).",
      "Forgetting the colon after each for line or mixing up the indentation."
    ],
    teacherNote: null,
    example: {
      title: "What appears on screen",
      content: "□ □ □",
      note: "Three squares of side length 50 drawn side by side horizontally, separated by a 5-step gap (the turtle moves 55 steps between squares). The turtle ends to the right of the third square facing right, with the pen down."
    },
    relatedWorksheetIds: ["ws-code-1", "ws-comp-5", "ws-match-4", "ws-match-5", "ws-tf-9", "ws-tf-10"]
  },

  /* ------------------------------- CODE 4 ------------------------------- */
  {
    id: "pc-4",
    index: 4,
    stage: 1,
    programLabel: "Program number 4",
    title: "List append and remove",
    originalPrompt: "Create a list x that contains (8 , 9 , 15 ,9) , add a new element ( 200 ) to the list by append function and remove the number 15 by remove function, then print the final list",
    displayPrompt: "Program number 4: Create a list x that contains (8 , 9 , 15 ,9) , add a new element ( 200 ) to the list by append function and remove the number 15 by remove function, then print the final list",
    sourcePage: 2,
    code: "x=[8 , 9 , 15 ,9]\nx.append(200)\nx.remove(15)\nprint(x)",
    whatItDoes: "Creates a list named x containing 8, 9, 15, and 9. append(200) adds 200 to the end of the list. remove(15) removes the number 15 from the list. print(x) displays the final list: [8, 9, 9, 200].",
    lineByLine: [
      { line: "x=[8 , 9 , 15 ,9]", text: "Creates the list x with the four values 8, 9, 15, 9 in that order. The extra spaces around commas are exactly as printed in the teacher's PDF and are valid Python." },
      { line: "x.append(200)", text: "Adds 200 to the end of x. The list becomes [8, 9, 15, 9, 200]." },
      { line: "x.remove(15)", text: "Removes the number 15 (by value, not by position). The list becomes [8, 9, 9, 200]." },
      { line: "print(x)", text: "Displays the final list on the screen: [8, 9, 9, 200]." }
    ],
    commands: [
      { term: "x = [ ... ]", meaning: "Creates a list. Values are separated by commas and placed inside square brackets." },
      { term: "x.append(200)", meaning: "Adds 200 as a new element at the end of the list. The list grows by one." },
      { term: "x.remove(15)", meaning: "Removes the first element equal to 15 from the list." },
      { term: "print(x)", meaning: "Displays the whole list, including the square brackets." }
    ],
    syntax: [
      "Method calls use a dot: listname.method(value).",
      "append and remove need parentheses around their argument.",
      "remove(15) removes the value 15, not the item at index 15.",
      "Keep the commands in the question's order: create → append → remove → print."
    ],
    memorize: [
      "x=[8 , 9 , 15 ,9]",
      "x.append(200)",
      "x.remove(15)",
      "print(x)",
      "Final output: [8, 9, 9, 200]"
    ],
    mistakes: [
      "Using square brackets instead of round brackets: x.append[200] or x.remove[15] — wrong syntax.",
      "Forgetting a closing parenthesis.",
      "Removing the wrong value (for example x.remove(200) or x.remove(9)).",
      "Forgetting that the original list has two 9s — only 15 is removed.",
      "Doing remove before append or printing before removing.",
      "Writing print x without parentheses (that is Python 2 style, not valid here)."
    ],
    teacherNote: "The original PDF prints the first line with spaces around the commas: x=[8 , 9 , 15 ,9]. Those spaces do not change how Python runs the code, but the display on this site preserves the teacher's exact text.",
    example: {
      title: "Output",
      content: "[8, 9, 9, 200]",
      note: "Step by step: [8, 9, 15, 9] → append(200) → [8, 9, 15, 9, 200] → remove(15) → [8, 9, 9, 200]."
    },
    relatedWorksheetIds: ["ws-code-3", "ws-code-4", "ws-match-1", "ws-match-3", "ws-comp-7", "ws-tf-6"]
  },

  /* ------------------------------- CODE 5 ------------------------------- */
  {
    id: "pc-5",
    index: 5,
    stage: 2,
    programLabel: "Program number 5",
    title: "Empty list filled by user input",
    originalPrompt: "Create an empty list with name x ,then fill it by append function with the following elements (5 ,9 , 8 , 20) , then print the list",
    displayPrompt: "Program number 5: Create an empty list with name x ,then fill it by append function with the following elements (5 ,9 , 8 , 20) , then print the list",
    sourcePage: 3,
    code: "x=[]\nfor i in range(4):\n    x.append(int(input(\"enter the element \")))\nprint(x)",
    whatItDoes: "Creates an empty list x. The For loop runs 4 times — once for each element. Each time, input() asks the user to type a value, int() converts that text into an integer, and append() adds the integer to the list x. After the loop finishes, print(x) displays the completed list. If the user enters 5, 9, 8, 20, the output is [5, 9, 8, 20].",
    lineByLine: [
      { line: "x=[]", text: "Creates an empty list named x. There are no elements inside yet." },
      { line: "for i in range(4):", text: "Repeats the indented block 4 times — enough for 4 elements. The colon opens the loop." },
      { line: "    x.append(int(input(\"enter the element \")))", text: "Indented 4 spaces. It works from the inside out: input(\"enter the element \") shows the message and reads text from the user → int(...) converts that text to a whole number → x.append(...) adds the number to the list. Notice the space before the closing quote in the message and the three closing parentheses at the end." },
      { line: "print(x)", text: "Not indented, so it runs once after the loop ends. It displays the final list." }
    ],
    commands: [
      { term: "x=[]", meaning: "Creates an empty list." },
      { term: "for i in range(4):", meaning: "Loops 4 times." },
      { term: "input(\"enter the element \")", meaning: "Reads a value from the user as text (a string). The message ends with a space." },
      { term: "int(...)", meaning: "Converts the user's text into an integer." },
      { term: "x.append(...)", meaning: "Adds the converted integer to the end of the list." },
      { term: "print(x)", meaning: "Displays the final list after the loop." }
    ],
    syntax: [
      "Nested calls: x.append(int(input(\"enter the element \"))) — three functions, three closing parentheses.",
      "The for body is indented 4 spaces; print(x) is not indented.",
      "Use double quotes around the message exactly as in the PDF, with the trailing space: \"enter the element \".",
      "range(4) because the program reads 4 elements."
    ],
    memorize: [
      "x=[]",
      "for i in range(4):",
      "    x.append(int(input(\"enter the element \")))",
      "print(x)",
      "int(input(...)) = read text, then convert to integer."
    ],
    mistakes: [
      "Forgetting int( ) — the list would store strings like ['5', '9', ...] instead of numbers [5, 9, ...].",
      "Wrong number of parentheses at the end — int(input(...)) needs int( ... ) and input( ... ) and append( ... ).",
      "Indenting print(x) — it would print the list during every loop iteration instead of once at the end.",
      "Using range(5) or range(3) instead of range(4).",
      "Omitting the trailing space in \"enter the element \" — the challenge checker compares string text exactly."
    ],
    teacherNote: "The prompt lists the elements (5, 9, 8, 20), while the code obtains those four values from the user with input( ). When you run the program, type 5, 9, 8, and 20 (pressing Enter after each) to produce [5, 9, 8, 20].",
    example: {
      title: "Example run (user types 5, 9, 8, 20)",
      content: "enter the element 5\nenter the element 9\nenter the element 8\nenter the element 20\n[5, 9, 8, 20]",
      note: "Each prompt and typed value appears on the same line in MU/IDLE; the final line is the printed list."
    },
    relatedWorksheetIds: ["ws-tf-4", "ws-comp-1", "ws-match-3"]
  },

  /* ------------------------------- CODE 6 ------------------------------- */
  {
    id: "pc-6",
    index: 6,
    stage: 2,
    programLabel: "Program number 6",
    title: "Tkinter window title",
    originalPrompt: "Using tkinter library create a window with name “win” and put a title for it “first semester revision”",
    displayPrompt: "Program number 6: Using tkinter library create a window with name “win” and put a title for it “first semester revision”",
    sourcePage: 3,
    code: "from tkinter import *\nwin=Tk()\nwin.title(\"first semester revision\")\nwin.mainloop()",
    whatItDoes: "Imports everything from the tkinter library, creates a GUI window and stores it in the variable win, sets the window's title bar text to \"first semester revision\", and starts the event loop with mainloop( ) so the window stays open and responds to the user until it is closed.",
    lineByLine: [
      { line: "from tkinter import *", text: "Imports all tkinter names so Tk can be used directly. tkinter is written in lowercase." },
      { line: "win=Tk()", text: "Creates the main window (Tk is capital T, lowercase k, followed by parentheses) and assigns it to the variable win." },
      { line: "win.title(\"first semester revision\")", text: "Calls the title method on the window and sets the title bar text to first semester revision. Double quotes, lowercase letters." },
      { line: "win.mainloop()", text: "Starts tkinter's event loop so the window is displayed and stays open until the user closes it." }
    ],
    commands: [
      { term: "from tkinter import *", meaning: "Imports all tkinter GUI tools." },
      { term: "Tk()", meaning: "Creates a tkinter main window object." },
      { term: "win.title(\"...\")", meaning: "Sets the text shown in the window's title bar." },
      { term: "win.mainloop()", meaning: "Keeps the window open and waiting for events." }
    ],
    syntax: [
      "Tk() has a capital T and no space before the parentheses.",
      "The window variable is named win.",
      "title takes the text inside double quotes in the PDF: \"first semester revision\".",
      "mainloop( ) always comes after setting the title (and size, if any)."
    ],
    memorize: [
      "from tkinter import *",
      "win=Tk()",
      "win.title(\"first semester revision\")",
      "win.mainloop()"
    ],
    mistakes: [
      "Writing tkinter() instead of Tk() — Tk is the window class.",
      "Writing win.title = \"...\" instead of calling win.title(\"...\").",
      "Writing Mainloop( ) or mainLoop( ) — it is all lowercase: mainloop().",
      "Changing the title text (spelling, capital letters, or extra spaces).",
      "Forgetting mainloop( ) — the window would not stay open.",
      "Forgetting the closing parenthesis on Tk( or mainloop(."
    ],
    teacherNote: "In the PDF, both tkinter programs are printed with the heading “Program number 6”. This is the first of the two (window title). This site numbers it Code 6 in order of appearance.",
    example: {
      title: "What appears on screen",
      content: "[ A blank tkinter window ]\nTitle bar: first semester revision",
      note: "The window stays open, showing its title, until you close it."
    },
    relatedWorksheetIds: []
  },

  /* ------------------------------- CODE 7 ------------------------------- */
  {
    id: "pc-7",
    index: 7,
    stage: 2,
    programLabel: "Program number 6 (second tkinter program in the PDF)",
    title: "Tkinter window dimension 600x400",
    originalPrompt: "Using tkinter library create a window with name “win” and determine its dimension to be (600x400)",
    displayPrompt: "Program number 6 (second): Using tkinter library create a window with name “win” and determine its dimension to be (600x400)",
    sourcePage: 3,
    code: "from tkinter import *\nwin=Tk()\nwin.geometry('600x400')\nwin.mainloop()",
    whatItDoes: "Imports tkinter, creates the window named win, sets its size to 600 pixels wide and 400 pixels high with win.geometry('600x400'), and starts mainloop( ) so the window remains visible.",
    lineByLine: [
      { line: "from tkinter import *", text: "Imports all tkinter names." },
      { line: "win=Tk()", text: "Creates the main window and stores it in win. This must happen before geometry( ) is called." },
      { line: "win.geometry('600x400')", text: "Sets the window width to 600 and height to 400. The format is width x height (a lowercase letter x between the two numbers), inside single quotes in the PDF." },
      { line: "win.mainloop()", text: "Displays the window and keeps it running until it is closed." }
    ],
    commands: [
      { term: "win.geometry('600x400')", meaning: "Sets the window dimensions: 600 pixels wide × 400 pixels high." },
      { term: "win.mainloop()", meaning: "Keeps the window open and responding." }
    ],
    syntax: [
      "The size string is '600x400' — 600 first (width), 400 second (height).",
      "Use the lowercase letter x, not *, ×, or a space.",
      "The PDF uses single quotes here: '600x400'.",
      "Order: import → Tk() → geometry(...) → mainloop()."
    ],
    memorize: [
      "from tkinter import *",
      "win=Tk()",
      "win.geometry('600x400')",
      "win.mainloop()"
    ],
    mistakes: [
      "Writing '600*400' or '600 x 400' — the separator must be the letter x with no spaces.",
      "Swapping the numbers (400x600 would be tall instead of wide).",
      "Using Geometry( ) with a capital G — method names are lowercase.",
      "Calling geometry( ) before Tk( ) has created the window.",
      "Using double quotes instead of the single quotes printed in the PDF (both work in Python, but exact reproduction needs single quotes).",
      "Forgetting mainloop( )."
    ],
    teacherNote: "The PDF has a numbering typo: it prints “Program number 6” for this second tkinter task as well, and there is no Program number 7. It is the 7th code in order of appearance, so this site labels it Code 7.",
    example: {
      title: "What appears on screen",
      content: "[ tkinter window, 600 pixels wide × 400 pixels high ]",
      note: "A blank window with width 600 and height 400."
    },
    relatedWorksheetIds: []
  },

  /* ------------------------------- CODE 8 ------------------------------- */
  {
    id: "pc-8",
    index: 8,
    stage: 2,
    programLabel: "Program number 8",
    title: "Open and show an image with PIL",
    originalPrompt: "Using PIL library open the image with name flower and display it",
    displayPrompt: "Program number 8: Using PIL library open the image with name flower and display it",
    sourcePage: 4,
    code: "from PIL import Image\nimg = Image.open(\"flower.jpg\")\nimg.show()",
    whatItDoes: "Imports the Image class from the PIL (Pillow) library. Image.open(\"flower.jpg\") opens the image file named flower.jpg and stores it in the variable img. img.show( ) displays the image using the computer's default image viewer.",
    lineByLine: [
      { line: "from PIL import Image", text: "Imports the Image class from PIL. PIL is uppercase and Image has a capital I." },
      { line: "img = Image.open(\"flower.jpg\")", text: "Opens the image file flower.jpg and stores it in img. Notice the spaces around = and the double quotes around the file name, exactly as in the PDF." },
      { line: "img.show()", text: "Displays the opened image on the screen." }
    ],
    commands: [
      { term: "from PIL import Image", meaning: "Imports the Image class used to open and work with pictures." },
      { term: "Image.open(\"flower.jpg\")", meaning: "Opens the image file flower.jpg from the current working folder." },
      { term: "img.show()", meaning: "Displays the image in the default image viewer." }
    ],
    syntax: [
      "PIL is in capitals; Image starts with a capital I.",
      "The file name includes the extension: \"flower.jpg\".",
      "Open uses a dot: Image.open(...).",
      "show( ) needs round parentheses.",
      "The variable img is lowercase."
    ],
    memorize: [
      "from PIL import Image",
      "img = Image.open(\"flower.jpg\")",
      "img.show()"
    ],
    mistakes: [
      "Writing from PIL import * or import PIL Image.",
      "Writing image.open(...) with a lowercase i.",
      "Forgetting the file extension (.jpg).",
      "Using the wrong file name (for example flower.png).",
      "Writing img.show without parentheses.",
      "Using print(img) — that prints information about the image object, it does not display the picture.",
      "The file flower.jpg must be in the program's working folder."
    ],
    teacherNote: null,
    example: {
      title: "What happens",
      content: "The default image viewer opens and displays flower.jpg.",
      note: "No text is printed in the console; the picture itself is displayed."
    },
    relatedWorksheetIds: []
  },

  /* ------------------------------- CODE 9 ------------------------------- */
  {
    id: "pc-9",
    index: 9,
    stage: 2,
    programLabel: "Program number 9",
    title: "Maximum and minimum of a list",
    originalPrompt: "create a list with name x contains values ( 8,10,5,9,6) Use the appropriate methods to get the maximum and minimum number inside the list.",
    displayPrompt: "Program number 9: create a list with name x contains values ( 8,10,5,9,6) Use the appropriate methods to get the maximum and minimum number inside the list.",
    sourcePage: 4,
    code: "x=[8,10,5,9,6]\na=max(x)\nb=min(x)\nprint('the max number = ' , a)\nprint('the min number = ' , b)",
    whatItDoes: "Creates the list x with values 8, 10, 5, 9, 6. max(x) finds the largest value (10) and stores it in a. min(x) finds the smallest value (5) and stores it in b. The two print statements display the results with the messages 'the max number =  10' and 'the min number =  5'.",
    lineByLine: [
      { line: "x=[8,10,5,9,6]", text: "Creates the list x containing 8, 10, 5, 9, and 6." },
      { line: "a=max(x)", text: "max(x) returns the largest number in the list (10) and stores it in a. No spaces around = in the PDF." },
      { line: "b=min(x)", text: "min(x) returns the smallest number in the list (5) and stores it in b." },
      { line: "print('the max number = ' , a)", text: "Prints the message in single quotes followed by the value of a. The message ends with a space before the closing quote, and there is a space before the comma." },
      { line: "print('the min number = ' , b)", text: "Same idea for the minimum: prints the message followed by the value of b." }
    ],
    commands: [
      { term: "max(x)", meaning: "Returns the maximum (largest) value in the list x." },
      { term: "min(x)", meaning: "Returns the minimum (smallest) value in the list x." },
      { term: "print('text' , variable)", meaning: "Displays the text followed by the value. The comma inside print adds a separating space." }
    ],
    syntax: [
      "max and min are lowercase built-in functions.",
      "Each print string uses single quotes in the PDF and ends with a space: 'the max number = '.",
      "There is a space before the comma inside print(...) — keeping it matches the PDF.",
      "Print max first, then min."
    ],
    memorize: [
      "x=[8,10,5,9,6]",
      "a=max(x)",
      "b=min(x)",
      "print('the max number = ' , a)",
      "print('the min number = ' , b)",
      "Output: the max number =  10  /  the min number =  5"
    ],
    mistakes: [
      "Writing Max( ) or Min( ) with capital letters — Python's built-ins are max( ) and min( ).",
      "Swapping max and min.",
      "Forgetting the trailing space inside the string or writing the message differently (for exact reproduction).",
      "Missing quotes around the message text.",
      "Using + between the string and the number instead of a comma (the teacher's code uses a comma).",
      "Changing the list values or their order."
    ],
    teacherNote: "Output has two spaces before the number: the quoted message ends with a space, and the comma in print( ) adds another separating space. So the printed line is: the max number =  10",
    example: {
      title: "Output",
      content: "the max number =  10\nthe min number =  5",
      note: "max(x) = 10 and min(x) = 5 for x = [8, 10, 5, 9, 6]."
    },
    relatedWorksheetIds: ["ws-match-2"]
  }
];

/* ==========================================================================
   EXAM MODELS (generated from the sources above — kept separate)
   Each model: 5 True/False + 10 Complete + 1 Matching board (5 pairs) + 3 Coding
   Marks: 5 + 10 + 5 + (10 + 10 + 10) = 50       Time: 60 minutes
   Source types: EXACT | MODIFIED | CONVERTED | PREDICTED
   ========================================================================== */

const examModels = [
  /* ======================================================================
     MODEL 1 — MOST LIKELY EXAM
     ====================================================================== */
  {
    id: "model1",
    modelNumber: 1,
    name: "Most Likely Exam",
    badge: "MODEL 1",
    tagline: "Built from the exact patterns that appeared on your teacher's old chapter test.",
    description: "Prioritises exact worksheet statements, the worksheet completion items, and the practical programs that match the old chapter test's style.",
    focus: ["Exact worksheet wording", "Old-test question patterns", "Original practical code"],
    timeLimitMin: 60,
    totalMarks: 50,
    wordBank: ["if", "print( )", "list", "float", "import", "while", "==", "condition", "input( )", "string", "turtle", "For", "int"],
    questions: [
      {
        id: "m1-q1", number: 1, part: "tf", marks: 1,
        prompt: "The python is considered as a high-level programming language",
        answer: true,
        sourceType: "EXACT", sourceId: "ws-tf-1",
        sourceRef: "Worksheet 2 — First Question, item 1",
        originalSourceQuestion: "The python is considered as a high-level programming language",
        explanation: "Python is a high-level programming language — it uses human-readable words and is translated for the computer. This exact statement was also True on the old chapter test."
      },
      {
        id: "m1-q2", number: 2, part: "tf", marks: 1,
        prompt: "The symbol % is used to get the remainder of a division",
        answer: true,
        sourceType: "CONVERTED", sourceId: "ws-comp-2",
        sourceRef: "Worksheet 2 — Second Question, item 2 (converted into a True/False statement, exactly as the old chapter test did)",
        originalSourceQuestion: "The symbol % is used to get the remainder of a division",
        explanation: "% is the remainder (modulo) operator. For example, 7 % 3 = 1 because 7 divided by 3 leaves remainder 1. The old chapter test asked this same completion item as a True/False statement."
      },
      {
        id: "m1-q3", number: 3, part: "tf", marks: 1,
        prompt: "The user can enter values while running the program through input() function",
        answer: true,
        sourceType: "EXACT", sourceId: "ws-tf-4",
        sourceRef: "Worksheet 2 — First Question, item 4",
        originalSourceQuestion: "The user can enter values while running the program through input() function",
        explanation: "input( ) lets the user type a value while the program is running and gives that value to the program. If a whole number is needed, int( ) converts the text — as in Code 5: int(input(\"enter the element \"))."
      },
      {
        id: "m1-q4", number: 4, part: "tf", marks: 1,
        prompt: "The function left (90) used to turn the turtle 90 degree to the right",
        answer: false,
        sourceType: "EXACT", sourceId: "ws-tf-10",
        sourceRef: "Worksheet 2 — First Question, item 10",
        originalSourceQuestion: "The function left (90) used to turn the turtle 90 degree to the right",
        explanation: "False. left(90) turns the turtle 90 degrees to the left. To turn to the right, use right(90). The function's name tells you the direction."
      },
      {
        id: "m1-q5", number: 5, part: "tf", marks: 1,
        prompt: "The turtle library used for making calculations in python",
        answer: false,
        sourceType: "EXACT", sourceId: "ws-tf-9",
        sourceRef: "Worksheet 2 — First Question, item 9",
        originalSourceQuestion: "The turtle library used for making calculations in python",
        explanation: "False. The turtle library is used to draw shapes and lines in Python (turtle graphics), not for calculations. Correction: The turtle library is used to draw shapes inside python."
      },
      {
        id: "m1-q6", number: 6, part: "complete", marks: 1,
        prompt: "The function ________ is used to receive inputs from the user.",
        answer: "input( )", accepted: ["input( )", "input()", "input", "input function"],
        sourceType: "MODIFIED", sourceId: "ws-comp-1",
        sourceRef: "Worksheet 2 — Second Question, item 1 (wording slightly reordered)",
        originalSourceQuestion: "input( ) the function used to receive inputs from the user.",
        explanation: "input( ) receives inputs from the user. The worksheet sentence is “input( ) the function used to receive inputs from the user.”"
      },
      {
        id: "m1-q7", number: 7, part: "complete", marks: 1,
        prompt: "The ________ statement is used to evaluate a condition whether it is true or false to execute instructions",
        answer: "if", accepted: ["if"],
        sourceType: "EXACT", sourceId: "ws-comp-3",
        sourceRef: "Worksheet 2 — Second Question, item 3",
        originalSourceQuestion: "The if statement is used to evaluate a condition whether it is true or false to execute instructions",
        explanation: "The if statement evaluates a condition as true or false and executes the instructions when the condition is true."
      },
      {
        id: "m1-q8", number: 8, part: "complete", marks: 1,
        prompt: "________ it is one of the comparison operators and it means equal",
        answer: "==", accepted: ["=="],
        sourceType: "EXACT", sourceId: "ws-comp-4",
        sourceRef: "Worksheet 2 — Second Question, item 4",
        originalSourceQuestion: "== it is one of the comparison operators and it means equal",
        explanation: "== compares two values for equality. One = assigns a value; two == compare values."
      },
      {
        id: "m1-q9", number: 9, part: "complete", marks: 1,
        prompt: "________ library used to draw shapes inside python",
        answer: "turtle", accepted: ["turtle"],
        sourceType: "EXACT", sourceId: "ws-comp-5",
        sourceRef: "Worksheet 2 — Second Question, item 5",
        originalSourceQuestion: "turtle library used to draw shapes inside python",
        explanation: "The turtle library is used to draw shapes inside Python, using commands such as forward( ), right( ), and left( )."
      },
      {
        id: "m1-q10", number: 10, part: "complete", marks: 1,
        prompt: "________ command used to import all the functions inside turtle library",
        answer: "import", accepted: ["import"],
        sourceType: "EXACT", sourceId: "ws-comp-6",
        sourceRef: "Worksheet 2 — Second Question, item 6",
        originalSourceQuestion: "import command used to import all the functions inside turtle library",
        explanation: "The import command brings library functions into a program. The full statement is from turtle import *, which imports all the turtle functions."
      },
      {
        id: "m1-q11", number: 11, part: "complete", marks: 1,
        prompt: "________ it is one of the data types that can store more than one value inside",
        answer: "list", accepted: ["list"],
        sourceType: "EXACT", sourceId: "ws-comp-7",
        sourceRef: "Worksheet 2 — Second Question, item 7",
        originalSourceQuestion: "list it is one of the data types that can store more than one value inside",
        explanation: "A list stores more than one value inside square brackets, for example my_list = [6, 8, 7, 9]."
      },
      {
        id: "m1-q12", number: 12, part: "complete", marks: 1,
        prompt: "We use the ________ loop to iterate instructions for specific number of times.",
        answer: "For", accepted: ["for", "for loop", "For loop", "For"],
        sourceType: "CONVERTED", sourceId: "ws-tf-5",
        sourceRef: "Worksheet 2 — First Question, item 5 (True statement converted into a completion item)",
        originalSourceQuestion: "We use For loop to iterate instructions for specific number of times",
        explanation: "A For loop repeats (iterates) instructions a specific number of times. The worksheet sentence is “We use For loop to iterate instructions for specific number of times.”"
      },
      {
        id: "m1-q13", number: 13, part: "complete", marks: 1,
        prompt: "We use the function ________ to enter decimal numbers.",
        answer: "float", accepted: ["float", "float()", "float( )", "float function"],
        sourceType: "CONVERTED", sourceId: "ws-tf-7",
        sourceRef: "Worksheet 2 — First Question, item 7 (True statement converted into a completion item)",
        originalSourceQuestion: "We use the function (float) to enter decimal numbers",
        explanation: "float is the function/data type for decimal numbers such as 3.14. Whole numbers use int."
      },
      {
        id: "m1-q14", number: 14, part: "complete", marks: 1,
        prompt: "If statement is used to test a ________ to execute appropriate instructions.",
        answer: "condition", accepted: ["condition", "a condition"],
        sourceType: "CONVERTED", sourceId: "ws-tf-8",
        sourceRef: "Worksheet 2 — First Question, item 8 (True statement converted into a completion item)",
        originalSourceQuestion: "If statement is used to test a condition to execute appropriate instructions",
        explanation: "An if statement tests a condition. If the condition is true, the appropriate instructions are executed."
      },
      {
        id: "m1-q15", number: 15, part: "complete", marks: 1,
        prompt: "The function ________ is used to display the information on the screen.",
        answer: "print( )", accepted: ["print( )", "print()", "print", "print function"],
        sourceType: "CONVERTED", sourceId: "ws-tf-2",
        sourceRef: "Worksheet 2 — First Question, item 2 (True statement converted into a completion item)",
        originalSourceQuestion: "The function print( ) used to display the information on the screen",
        explanation: "print( ) displays information on the screen. input( ) is the opposite: it receives information from the user."
      },
      {
        id: "m1-q16", number: 16, part: "matching", marks: 5,
        prompt: "Match each item in column A with its correct description in column B.",
        pairs: [
          {
            id: "m1-p1", left: "list.remove( )", right: "remove an element from the list",
            sourceType: "EXACT", sourceId: "ws-match-1",
            sourceRef: "Worksheet 2 — Fourth Question, item 1",
            originalSourceQuestion: "1. list.remove( ) → c. C. remove an element from the list",
            explanation: "list.remove(value) removes the given element from the list. In Code 4, x.remove(15) removes 15."
          },
          {
            id: "m1-p2", left: "list.append( )", right: "add a new element to the list",
            sourceType: "EXACT", sourceId: "ws-match-3",
            sourceRef: "Worksheet 2 — Fourth Question, item 3",
            originalSourceQuestion: "3. list.append( ) → a. A. add a new element to the list",
            explanation: "list.append(value) adds a new element to the end of the list. In Code 4, x.append(200) adds 200."
          },
          {
            id: "m1-p3", left: "penup( )", right: "moving the turtle without drawing a line",
            sourceType: "EXACT", sourceId: "ws-match-4",
            sourceRef: "Worksheet 2 — Fourth Question, item 4",
            originalSourceQuestion: "4. penup( ) → b. B. moving the turtle without drawing a line",
            explanation: "penup( ) lifts the turtle's pen, so when the turtle moves it does not draw a line."
          },
          {
            id: "m1-p4", left: "Max(list)", right: "get the maximum value in a list",
            sourceType: "EXACT", sourceId: "ws-match-2",
            sourceRef: "Worksheet 2 — Fourth Question, item 2",
            originalSourceQuestion: "2. Max(list) → e. E. get the maximum value in a list",
            explanation: "Max(list) gets the largest value in a list. In real Python the built-in is written in lowercase: max(list)."
          },
          {
            id: "m1-p5", left: "input( )", right: "the function used to receive inputs from the user",
            sourceType: "CONVERTED", sourceId: "ws-comp-1",
            sourceRef: "Worksheet 2 — Second Question, item 1 (converted into a matching pair)",
            originalSourceQuestion: "input( ) the function used to receive inputs from the user.",
            explanation: "input( ) receives values typed by the user while the program is running. In Code 5 it is used inside int(input(\"enter the element \"))."
          }
        ]
      },
      {
        id: "m1-q17", number: 17, part: "coding", marks: 10, isBonus: false,
        prompt: "Using Python language and MU editor, write the following program:\n\nProgram number 1: Write a program to print the numbers from 5 to 20 with step 2 using For loop",
        expectedCode: "for i in range(5,10,2):\n    print(i)",
        acceptedVariations: [
          {
            code: "for i in range(5,21,2):\n    print(i)",
            note: "Logically matches “from 5 to 20” (prints 5, 7, 9, 11, 13, 15, 17, 19). Accepted in the exam simulator, but the PDF's original code uses range(5,10,2)."
          }
        ],
        sourceType: "EXACT", sourceId: "pc-1",
        sourceRef: "G 12 Practical revision.pdf — Program number 1 (page 1)",
        originalSourceQuestion: "Write a program to print the numbers from 5 to 20 with step 2 using For loop",
        explanation: "Original code: for i in range(5,10,2): with print(i) indented 4 spaces. Note: the prompt says “to 20”, but the teacher's printed code uses 10 as the stop value, so the original prints 5, 7, 9. Both the printed original and the logically prompt-matching range(5,21,2) are accepted in this simulator."
      },
      {
        id: "m1-q18", number: 18, part: "coding", marks: 10, isBonus: false,
        prompt: "Using Python language and MU editor, write the following program:\n\nProgram number 4: Create a list x that contains (8 , 9 , 15 ,9) , add a new element ( 200 ) to the list by append function and remove the number 15 by remove function, then print the final list",
        expectedCode: "x=[8 , 9 , 15 ,9]\nx.append(200)\nx.remove(15)\nprint(x)",
        acceptedVariations: [],
        sourceType: "EXACT", sourceId: "pc-4",
        sourceRef: "G 12 Practical revision.pdf — Program number 4 (page 2)",
        originalSourceQuestion: "Create a list x that contains (8 , 9 , 15 ,9) , add a new element ( 200 ) to the list by append function and remove the number 15 by remove function, then print the final list",
        explanation: "Line 1 creates x = [8, 9, 15, 9]. x.append(200) adds 200 at the end → [8, 9, 15, 9, 200]. x.remove(15) removes 15 → [8, 9, 9, 200]. print(x) outputs [8, 9, 9, 200]. Extra spaces around commas in the original do not affect the result and are ignored by the checker."
      },
      {
        id: "m1-q19", number: 19, part: "coding", marks: 10, isBonus: true,
        prompt: "Bonus Question: Write a code that move the turtle 100 steps and turn right with 90 degrees",
        expectedCode: "forward(100)\nright(90)",
        acceptedVariations: [
          {
            code: "from turtle import *\nforward(100)\nright(90)",
            note: "Includes from turtle import * so the turtle functions are available."
          },
          {
            code: "import turtle\nturtle.forward(100)\nturtle.right(90)",
            note: "Uses import turtle with the turtle. prefix — the same idea, valid Python."
          }
        ],
        sourceType: "MODIFIED", sourceId: "ws-code-2",
        sourceRef: "Worksheet 2 — Third Question, item 2 (values changed: 200→100, left→right, 120→90). This wording is the same style as the old chapter test, Third Question item 1.",
        originalSourceQuestion: "Write a code that move the turtle 200 steps and turn left with 120 degrees → forward(200) / left(120)",
        explanation: "forward(100) moves the turtle 100 steps; right(90) turns it 90 degrees to the right. The values were changed from the worksheet version (forward(200), left(120)) and the old chapter test asked this 100-step/right-90 wording. Keep the order: move first, then turn."
      }
    ]
  },

  /* ======================================================================
     MODEL 2 — MODIFIED QUESTIONS EXAM
     ====================================================================== */
  {
    id: "model2",
    modelNumber: 2,
    name: "Modified Questions Exam",
    badge: "MODEL 2",
    tagline: "Same concepts, changed wording, converted statements, and new values.",
    description: "Trains you to recognise the worksheet ideas when the teacher changes a word, flips a statement, or changes the numbers in a practical program.",
    focus: ["Changed wording", "Converted True/False → Complete", "Changed numbers & values"],
    timeLimitMin: 60,
    totalMarks: 50,
    wordBank: ["shapes", "remove", "right", "data types", "%", "high-level", "condition", "append", "left", "interpret", "float", "calculations", "strings", "input( )"],
    questions: [
      {
        id: "m2-q1", number: 1, part: "tf", marks: 1,
        prompt: "The function left (90) used to turn the turtle 90 degree to the left",
        answer: true,
        sourceType: "MODIFIED", sourceId: "ws-tf-10",
        sourceRef: "Worksheet 2 — First Question, item 10 (word changed: right → left)",
        originalSourceQuestion: "The function left (90) used to turn the turtle 90 degree to the right",
        explanation: "True. The worksheet statement was false because it said “right”; changing the last word to “left” makes it correct, because left(90) turns the turtle 90 degrees to the left."
      },
      {
        id: "m2-q2", number: 2, part: "tf", marks: 1,
        prompt: "The function input() is used to display the information on the screen",
        answer: false,
        sourceType: "MODIFIED", sourceId: "ws-tf-2",
        sourceRef: "Combined / modified from Worksheet 2 — First Question item 2 and Second Question item 1",
        originalSourceQuestion: "The function print( ) used to display the information on the screen",
        explanation: "False. input( ) receives information from the user; print( ) is the function that displays information on the screen."
      },
      {
        id: "m2-q3", number: 3, part: "tf", marks: 1,
        prompt: "We can use any text editor like word to run the python code",
        answer: false,
        sourceType: "MODIFIED", sourceId: "ws-tf-3",
        sourceRef: "Worksheet 2 — First Question, item 3 (word changed: interpret → run)",
        originalSourceQuestion: "We can use any text editor like word to interpret the python code",
        explanation: "False. Word is a word processor; it cannot run Python code. Running Python needs a Python interpreter or an IDE such as IDLE or MU. You can type code in a text editor, but typing is not running."
      },
      {
        id: "m2-q4", number: 4, part: "tf", marks: 1,
        prompt: "The turtle library is used for drawing shapes inside python",
        answer: true,
        sourceType: "MODIFIED", sourceId: "ws-tf-9",
        sourceRef: "Worksheet 2 — First Question, item 9 (corrected version of the false statement)",
        originalSourceQuestion: "The turtle library used for making calculations in python",
        explanation: "True. The worksheet statement was false because it said “making calculations”; the correct fact is that the turtle library is used to draw shapes inside Python (see also Second Question item 5)."
      },
      {
        id: "m2-q5", number: 5, part: "tf", marks: 1,
        prompt: "We use the function int to enter decimal numbers",
        answer: false,
        sourceType: "MODIFIED", sourceId: "ws-tf-7",
        sourceRef: "Worksheet 2 — First Question, item 7 (function changed: float → int)",
        originalSourceQuestion: "We use the function (float) to enter decimal numbers",
        explanation: "False. float is used for decimal numbers (for example 3.14). int is used for whole numbers (integers) such as 5 or 20."
      },
      {
        id: "m2-q6", number: 6, part: "complete", marks: 1,
        prompt: "The Python language is considered as a ________ programming language.",
        answer: "high-level", accepted: ["high-level", "high level", "highlevel"],
        sourceType: "CONVERTED", sourceId: "ws-tf-1",
        sourceRef: "Worksheet 2 — First Question, item 1 (True statement converted into a completion item)",
        originalSourceQuestion: "The python is considered as a high-level programming language",
        explanation: "Python is a high-level programming language. “High-level” describes a language that is easy for humans to read and write, compared with low-level machine language."
      },
      {
        id: "m2-q7", number: 7, part: "complete", marks: 1,
        prompt: "The list could contain different values like ________ and numbers.",
        answer: "strings", accepted: ["strings", "string", "str"],
        sourceType: "CONVERTED", sourceId: "ws-tf-6",
        sourceRef: "Worksheet 2 — First Question, item 6 (True statement converted into a completion item)",
        originalSourceQuestion: "The list could contain different values like strings and numbers",
        explanation: "A Python list can contain values of different types, such as strings (text) and numbers together: [\"Ali\", 17, 9.5]."
      },
      {
        id: "m2-q8", number: 8, part: "complete", marks: 1,
        prompt: "The function left(90) turns the turtle 90 degree to the ________.",
        answer: "left", accepted: ["left"],
        sourceType: "CONVERTED", sourceId: "ws-tf-10",
        sourceRef: "Worksheet 2 — First Question, item 10 (false statement corrected and converted into a completion item)",
        originalSourceQuestion: "The function left (90) used to turn the turtle 90 degree to the right",
        explanation: "left(90) turns the turtle 90 degrees to the left. The function name matches the direction; right(90) would turn to the right."
      },
      {
        id: "m2-q9", number: 9, part: "complete", marks: 1,
        prompt: "The turtle library is not used for making ________ in python.",
        answer: "calculations", accepted: ["calculations", "calculation", "math", "maths"],
        sourceType: "CONVERTED", sourceId: "ws-tf-9",
        sourceRef: "Worksheet 2 — First Question, item 9 (false statement converted into a true completion item using “not”)",
        originalSourceQuestion: "The turtle library used for making calculations in python",
        explanation: "The turtle library is NOT used for making calculations — it is used to draw shapes. The word “not” makes this sentence true."
      },
      {
        id: "m2-q10", number: 10, part: "complete", marks: 1,
        prompt: "The turtle library is used to draw ________ inside python.",
        answer: "shapes", accepted: ["shapes", "shape"],
        sourceType: "MODIFIED", sourceId: "ws-comp-5",
        sourceRef: "Worksheet 2 — Second Question, item 5 (blank moved to the end)",
        originalSourceQuestion: "turtle library used to draw shapes inside python",
        explanation: "The turtle library is used to draw shapes inside Python. In the worksheet the blank was the word turtle; here the blank is shapes."
      },
      {
        id: "m2-q11", number: 11, part: "complete", marks: 1,
        prompt: "The ________ symbol is used to get the remainder of a division.",
        answer: "%", accepted: ["%"],
        sourceType: "MODIFIED", sourceId: "ws-comp-2",
        sourceRef: "Worksheet 2 — Second Question, item 2 (blank moved before “symbol”)",
        originalSourceQuestion: "The symbol % is used to get the remainder of a division",
        explanation: "The % symbol gives the remainder of a division: 7 % 3 = 1."
      },
      {
        id: "m2-q12", number: 12, part: "complete", marks: 1,
        prompt: "We cannot use any text editor like Word to ________ the python code.",
        answer: "interpret", accepted: ["interpret", "run", "execute"],
        sourceType: "CONVERTED", sourceId: "ws-tf-3",
        sourceRef: "Worksheet 2 — First Question, item 3 (false statement rewritten as a true completion item)",
        originalSourceQuestion: "We can use any text editor like word to interpret the python code",
        explanation: "Word cannot interpret (run) Python code. A Python interpreter or an IDE such as IDLE or MU is needed to interpret Python code."
      },
      {
        id: "m2-q13", number: 13, part: "complete", marks: 1,
        prompt: "The list is one of the ________ that can store more than one value inside.",
        answer: "data types", accepted: ["data types", "data type", "datatypes", "datatype"],
        sourceType: "MODIFIED", sourceId: "ws-comp-7",
        sourceRef: "Worksheet 2 — Second Question, item 7 (blank moved to “data types”)",
        originalSourceQuestion: "list it is one of the data types that can store more than one value inside",
        explanation: "A list is a data type that stores more than one value. In the worksheet the blank was list; here the blank is data types."
      },
      {
        id: "m2-q14", number: 14, part: "complete", marks: 1,
        prompt: "list.________( ) adds a new element to the list.",
        answer: "append", accepted: ["append", "append()", "append( )"],
        sourceType: "CONVERTED", sourceId: "ws-match-3",
        sourceRef: "Worksheet 2 — Fourth Question, item 3 (matching description converted into a completion item)",
        originalSourceQuestion: "list.append( ) → add a new element to the list",
        explanation: "list.append(value) adds a new element at the end of the list. For example [8, 9] becomes [8, 9, 200] after append(200)."
      },
      {
        id: "m2-q15", number: 15, part: "complete", marks: 1,
        prompt: "list.________( ) removes an element from the list.",
        answer: "remove", accepted: ["remove", "remove()", "remove( )"],
        sourceType: "CONVERTED", sourceId: "ws-match-1",
        sourceRef: "Worksheet 2 — Fourth Question, item 1 (matching description converted into a completion item)",
        originalSourceQuestion: "list.remove( ) → remove an element from the list",
        explanation: "list.remove(value) removes the given element from the list. For example, [8, 9, 15, 9] becomes [8, 9, 9] after remove(15)."
      },
      {
        id: "m2-q16", number: 16, part: "matching", marks: 5,
        prompt: "Match each item in column A with its correct description in column B.",
        pairs: [
          {
            id: "m2-p1", left: "pendown( )", right: "moving the turtle with drawing a line",
            sourceType: "EXACT", sourceId: "ws-match-5",
            sourceRef: "Worksheet 2 — Fourth Question, item 5",
            originalSourceQuestion: "5. Pendown( ) → d. D. moving the turtle with drawing a line",
            explanation: "pendown( ) puts the pen down on the drawing area, so when the turtle moves it draws a line."
          },
          {
            id: "m2-p2", left: "Max(list)", right: "get the maximum value in a list",
            sourceType: "EXACT", sourceId: "ws-match-2",
            sourceRef: "Worksheet 2 — Fourth Question, item 2",
            originalSourceQuestion: "2. Max(list) → e. E. get the maximum value in a list",
            explanation: "Max(list) gets the largest value in a list. In real Python code, the built-in is lowercase max(list)."
          },
          {
            id: "m2-p3", left: "penup( )", right: "moving the turtle without drawing a line",
            sourceType: "EXACT", sourceId: "ws-match-4",
            sourceRef: "Worksheet 2 — Fourth Question, item 4",
            originalSourceQuestion: "4. penup( ) → b. B. moving the turtle without drawing a line",
            explanation: "penup( ) lifts the pen off the drawing area, so the turtle can move without drawing."
          },
          {
            id: "m2-p4", left: "For loop", right: "iterate instructions for specific number of times",
            sourceType: "CONVERTED", sourceId: "ws-tf-5",
            sourceRef: "Worksheet 2 — First Question, item 5 (True statement converted into a matching pair)",
            originalSourceQuestion: "We use For loop to iterate instructions for specific number of times",
            explanation: "A For loop iterates (repeats) instructions a specific number of times — for example, range(3) repeats 3 times."
          },
          {
            id: "m2-p5", left: "float", right: "used to enter decimal numbers",
            sourceType: "CONVERTED", sourceId: "ws-tf-7",
            sourceRef: "Worksheet 2 — First Question, item 7 (True statement converted into a matching pair)",
            originalSourceQuestion: "We use the function (float) to enter decimal numbers",
            explanation: "The float function/type is used for decimal numbers such as 5.6; int is for whole numbers."
          }
        ]
      },
      {
        id: "m2-q17", number: 17, part: "coding", marks: 10, isBonus: false,
        prompt: "Using Python language and MU editor, write the following program:\n\nWrite a program to print the even numbers from 30 to 4 with For loop",
        expectedCode: "for i in range(30,2,-2):\n    print(i)",
        acceptedVariations: [
          {
            code: "for i in range(30,3,-2):\n    print(i)",
            note: "Also prints 30, 28, 26, ..., 4. The stop value 3 is excluded and the next step would be 2, so 4 is the last value printed."
          }
        ],
        sourceType: "MODIFIED", sourceId: "pc-2",
        sourceRef: "G 12 Practical revision.pdf — Program number 2 (page 1), numbers changed from 20→2 to 30→4",
        originalSourceQuestion: "Write a program to print the even numbers from 20 to 2 with For loop → for i in range(20,0,-2): / print(i)",
        explanation: "Original code: for i in range(20,0,-2): with print(i) indented 4 spaces. For “from 30 to 4” the start is 30, the step is -2, and the stop must be 2 (one step below 4) so that 4 is included: range(30,2,-2) prints 30, 28, ..., 4."
      },
      {
        id: "m2-q18", number: 18, part: "coding", marks: 10, isBonus: false,
        prompt: "Using Python language and MU editor, write the following program:\n\nCreate a list with name x contains values (14, 7, 20, 3, 11). Use the appropriate methods to get the maximum and minimum number inside the list, then print them.",
        expectedCode: "x=[14,7,20,3,11]\na=max(x)\nb=min(x)\nprint('the max number = ' , a)\nprint('the min number = ' , b)",
        acceptedVariations: [
          {
            code: "x=[14,7,20,3,11]\nprint('the max number = ' , max(x))\nprint('the min number = ' , min(x))",
            note: "Calls max(x) and min(x) directly inside print( ) — no a and b variables."
          }
        ],
        sourceType: "MODIFIED", sourceId: "pc-9",
        sourceRef: "G 12 Practical revision.pdf — Program number 9 (page 4), list values changed and “then print them” added to the prompt",
        originalSourceQuestion: "create a list with name x contains values ( 8,10,5,9,6) Use the appropriate methods to get the maximum and minimum number inside the list.",
        explanation: "Same structure as Code 9 with new values: x = [14, 7, 20, 3, 11]; a = max(x) = 20; b = min(x) = 3. The two print statements use the teacher's messages, so the output is “the max number =  20” and “the min number =  3”."
      },
      {
        id: "m2-q19", number: 19, part: "coding", marks: 10, isBonus: true,
        prompt: "Bonus Question: Using tkinter library create a window with name “win”, put a title for it “computer revision” and determine its dimension to be (500x300)",
        expectedCode: "from tkinter import *\nwin=Tk()\nwin.title(\"computer revision\")\nwin.geometry('500x300')\nwin.mainloop()",
        acceptedVariations: [
          {
            code: "from tkinter import *\nwin=Tk()\nwin.geometry('500x300')\nwin.title(\"computer revision\")\nwin.mainloop()",
            note: "geometry( ) and title( ) are swapped — both orders are correct as long as both come after win=Tk() and before win.mainloop()."
          }
        ],
        sourceType: "MODIFIED", sourceId: "pc-6", sourceIds: ["pc-6", "pc-7"],
        sourceRef: "G 12 Practical revision.pdf — the two tkinter programs printed as Program number 6 (page 3); title and dimension changed and combined into one bonus task",
        originalSourceQuestion: "Program 6 (title): first semester revision; second Program 6: dimension (600x400)",
        explanation: "Combines the two tkinter revision programs: import tkinter, create win=Tk(), set title(\"computer revision\"), set geometry('500x300') — width 500, height 300, lowercase x and single quotes — then win.mainloop(). title and geometry can be in either order."
      }
    ]
  },

  /* ======================================================================
     MODEL 3 — CHALLENGE EXAM
     ====================================================================== */
  {
    id: "model3",
    modelNumber: 3,
    name: "Challenge Exam",
    badge: "MODEL 3",
    tagline: "Less obvious worksheet items and practical-code reasoning — no repeats from Models 1 and 2.",
    description: "Tests whether you really understand the material: matching concepts in new combinations, completion items taken from the code lines and practical programs, and unseen practical tasks.",
    focus: ["Unused worksheet items", "Practical-code reasoning", "New matching combinations"],
    timeLimitMin: 60,
    totalMarks: 50,
    wordBank: ["range", "sort", "forward", "penup", "10", "title", "turtle", "backward", "print", "geometry", "9", "append", "pendown", "remove", "left"],
    questions: [
      {
        id: "m3-q1", number: 1, part: "tf", marks: 1,
        prompt: "The symbol == is used to get the remainder of a division.",
        answer: false,
        sourceType: "MODIFIED", sourceId: "ws-comp-4",
        sourceRef: "Modified from Worksheet 2 — Second Question items 2 and 4 (symbols swapped)",
        originalSourceQuestion: "== it is one of the comparison operators and it means equal; The symbol % is used to get the remainder of a division",
        explanation: "False. == is a comparison operator that checks equality. The remainder of a division is found with the % operator. The question swaps the two symbols to test whether you really know each one."
      },
      {
        id: "m3-q2", number: 2, part: "tf", marks: 1,
        prompt: "We use the function float to enter decimal numbers",
        answer: true,
        sourceType: "EXACT", sourceId: "ws-tf-7",
        sourceRef: "Worksheet 2 — First Question, item 7",
        originalSourceQuestion: "We use the function (float) to enter decimal numbers",
        explanation: "True. float is the function/type for decimal numbers. Whole numbers use int. (This exact worksheet statement had not appeared in Models 1 or 2.)"
      },
      {
        id: "m3-q3", number: 3, part: "tf", marks: 1,
        prompt: "The function right(90) turns the turtle 90 degrees to the right.",
        answer: true,
        sourceType: "MODIFIED", sourceId: "ws-tf-10",
        sourceRef: "Worksheet 2 — First Question, item 10 (corrected counterpart of the false left(90) statement)",
        originalSourceQuestion: "The function left (90) used to turn the turtle 90 degree to the right",
        explanation: "True. right(90) turns the turtle 90 degrees to the right. The worksheet statement was false only because it used left(90) with “to the right”."
      },
      {
        id: "m3-q4", number: 4, part: "tf", marks: 1,
        prompt: "In the practical revision, range(20, 0, -2) generates the even numbers from 20 down to 2.",
        answer: true,
        sourceType: "CONVERTED", sourceId: "pc-2",
        sourceRef: "G 12 Practical revision.pdf — Program number 2 (page 1), code behaviour converted into a True/False statement",
        originalSourceQuestion: "for i in range(20,0,-2): print(i)",
        explanation: "True. range(20, 0, -2) starts at 20, stops before 0, and moves with step -2: 20, 18, 16, 14, 12, 10, 8, 6, 4, 2. The print(i) inside the loop prints these even numbers."
      },
      {
        id: "m3-q5", number: 5, part: "tf", marks: 1,
        prompt: "The function input() is used to convert text into an integer.",
        answer: false,
        sourceType: "CONVERTED", sourceId: "pc-5",
        sourceRef: "G 12 Practical revision.pdf — Program number 5 (page 3), combined with Worksheet 2 — Second Question item 1",
        originalSourceQuestion: "x.append(int(input(\"enter the element \")))",
        explanation: "False. input( ) only reads text from the user. It is int( ) that converts that text into an integer. Code 5 nests them: int(input(\"enter the element \")) — input reads, int converts, append adds."
      },
      {
        id: "m3-q6", number: 6, part: "complete", marks: 1,
        prompt: "We write from ________ import * to import all the functions of the turtle library.",
        answer: "turtle", accepted: ["turtle"],
        sourceType: "MODIFIED", sourceId: "ws-code-1",
        sourceRef: "Modified from Worksheet 2 — Third Question item 1 (code line converted into a completion item)",
        originalSourceQuestion: "Write a code that import all the functions of the turtle library → from turtle import *",
        explanation: "The line from turtle import * imports all the functions of the turtle library. With the blank in front of import *, the missing word is turtle."
      },
      {
        id: "m3-q7", number: 7, part: "complete", marks: 1,
        prompt: "The function ________(200) moves the turtle 200 steps.",
        answer: "forward", accepted: ["forward"],
        sourceType: "MODIFIED", sourceId: "ws-code-2",
        sourceRef: "Modified from Worksheet 2 — Third Question item 2 (first code line converted into a completion item)",
        originalSourceQuestion: "Write a code that move the turtle 200 steps and turn left with 120 degrees → forward(200) / left(120)",
        explanation: "forward(200) moves the turtle 200 steps. forward is the turtle's movement command; left(120) would turn it."
      },
      {
        id: "m3-q8", number: 8, part: "complete", marks: 1,
        prompt: "The code my_list=[6,8,7,________] stores the values 6, 8, 7, 9 inside a list.",
        answer: "9", accepted: ["9"],
        sourceType: "MODIFIED", sourceId: "ws-code-3",
        sourceRef: "Modified from Worksheet 2 — Third Question item 3 (last value blanked)",
        originalSourceQuestion: "Declare a list named my_list and store these values inside ( 6,8,7,9) → my_list=[6,8,7,9]",
        explanation: "The worksheet list is my_list=[6,8,7,9], so the missing last value is 9."
      },
      {
        id: "m3-q9", number: 9, part: "complete", marks: 1,
        prompt: "To sort the list my_list, we write my_list.________( ).",
        answer: "sort", accepted: ["sort", "sort()", "my_list.sort()"],
        sourceType: "CONVERTED", sourceId: "ws-code-4",
        sourceRef: "Worksheet 2 — Third Question, item 4 (code-writing answer converted into a completion item)",
        originalSourceQuestion: "Write a code to sort the previous list and print it → my_list.sort() / print(my_list)",
        explanation: "The list method sort( ) sorts my_list in ascending order: my_list.sort()."
      },
      {
        id: "m3-q10", number: 10, part: "complete", marks: 1,
        prompt: "After sorting the list, we use the ________ function to print it.",
        answer: "print", accepted: ["print", "print()", "print( )", "print function"],
        sourceType: "CONVERTED", sourceId: "ws-code-4",
        sourceRef: "Worksheet 2 — Third Question, item 4 (second code line converted into a completion item)",
        originalSourceQuestion: "Write a code to sort the previous list and print it → my_list.sort() / print(my_list)",
        explanation: "print( ) displays the list on the screen: print(my_list) outputs [6, 7, 8, 9] after sorting."
      },
      {
        id: "m3-q11", number: 11, part: "complete", marks: 1,
        prompt: "The function ________( ) moves the turtle without drawing a line.",
        answer: "penup", accepted: ["penup", "pen up", "penup()", "penup( )"],
        sourceType: "CONVERTED", sourceId: "ws-match-4",
        sourceRef: "Worksheet 2 — Fourth Question, item 4 (matching description converted into a completion item)",
        originalSourceQuestion: "penup( ) → moving the turtle without drawing a line",
        explanation: "penup( ) lifts the pen. When the turtle moves after penup( ), no line is drawn. (Code 3 uses penup( ) between squares.)"
      },
      {
        id: "m3-q12", number: 12, part: "complete", marks: 1,
        prompt: "The function ________( ) moves the turtle with drawing a line.",
        answer: "pendown", accepted: ["pendown", "pen down", "pendown()", "pendown( )"],
        sourceType: "CONVERTED", sourceId: "ws-match-5",
        sourceRef: "Worksheet 2 — Fourth Question, item 5 (matching description converted into a completion item)",
        originalSourceQuestion: "Pendown( ) → moving the turtle with drawing a line",
        explanation: "pendown( ) puts the pen back down, so the turtle draws a line when it moves. (Code 3 uses pendown( ) after moving to the next square.)"
      },
      {
        id: "m3-q13", number: 13, part: "complete", marks: 1,
        prompt: "In the For loop, the ________ function generates the sequence of numbers.",
        answer: "range", accepted: ["range", "range()", "range( )", "range function"],
        sourceType: "CONVERTED", sourceId: "pc-1",
        sourceRef: "G 12 Practical revision.pdf — Programs 1 and 2 (page 1), code converted into a completion item",
        originalSourceQuestion: "for i in range(5,10,2): / for i in range(20,0,-2):",
        explanation: "range( ) generates the numbers used by the For loop. range(5,10,2) gives 5, 7, 9; range(20,0,-2) counts down 20, 18, ..., 2."
      },
      {
        id: "m3-q14", number: 14, part: "complete", marks: 1,
        prompt: "In tkinter, the line win.________('600x400') determines the window dimension.",
        answer: "geometry", accepted: ["geometry", "geometry()", "win.geometry", "geometry( )"],
        sourceType: "CONVERTED", sourceId: "pc-7",
        sourceRef: "G 12 Practical revision.pdf — the second Program number 6 (page 3), code converted into a completion item",
        originalSourceQuestion: "win.geometry('600x400')",
        explanation: "win.geometry('600x400') sets the window size: 600 pixels wide and 400 pixels high. The method name is geometry."
      },
      {
        id: "m3-q15", number: 15, part: "complete", marks: 1,
        prompt: "For x = [8, 10, 5, 9, 6], the value of max(x) is ________.",
        answer: "10", accepted: ["10"],
        sourceType: "CONVERTED", sourceId: "pc-9",
        sourceRef: "G 12 Practical revision.pdf — Program number 9 (page 4), code output converted into a completion item",
        originalSourceQuestion: "x=[8,10,5,9,6] / a=max(x)",
        explanation: "max(x) returns the largest value in the list [8, 10, 5, 9, 6], which is 10. (min(x) would return 5.)"
      },
      {
        id: "m3-q16", number: 16, part: "matching", marks: 5,
        prompt: "Match each item in column A with its correct description in column B.",
        pairs: [
          {
            id: "m3-p1", left: "list.append( )", right: "add a new element to the list",
            sourceType: "EXACT", sourceId: "ws-match-3",
            sourceRef: "Worksheet 2 — Fourth Question, item 3",
            originalSourceQuestion: "3. list.append( ) → a. A. add a new element to the list",
            explanation: "list.append(value) adds a new element at the end of a list — for example, x.append(200)."
          },
          {
            id: "m3-p2", left: "import", right: "command used to import all the functions inside turtle library",
            sourceType: "CONVERTED", sourceId: "ws-comp-6",
            sourceRef: "Worksheet 2 — Second Question, item 6 (completion item converted into a matching pair)",
            originalSourceQuestion: "import command used to import all the functions inside turtle library",
            explanation: "The import command brings functions from a library into the program; from turtle import * imports all turtle functions."
          },
          {
            id: "m3-p3", left: "==", right: "comparison operator that means equal",
            sourceType: "CONVERTED", sourceId: "ws-comp-4",
            sourceRef: "Worksheet 2 — Second Question, item 4 (completion item converted into a matching pair)",
            originalSourceQuestion: "== it is one of the comparison operators and it means equal",
            explanation: "== is the comparison operator that checks whether two values are equal. It is not the assignment operator =."
          },
          {
            id: "m3-p4", left: "forward(200)", right: "moves the turtle 200 steps",
            sourceType: "CONVERTED", sourceId: "ws-code-2",
            sourceRef: "Worksheet 2 — Third Question, item 2 (code line converted into a matching pair)",
            originalSourceQuestion: "Write a code that move the turtle 200 steps and turn left with 120 degrees → forward(200)",
            explanation: "forward(200) moves the turtle forward 200 steps. Turning is done separately with left(120)."
          },
          {
            id: "m3-p5", left: "range(20, 0, -2)", right: "generates the even numbers from 20 down to 2",
            sourceType: "CONVERTED", sourceId: "pc-2",
            sourceRef: "G 12 Practical revision.pdf — Program number 2 (page 1), code converted into a matching pair",
            originalSourceQuestion: "for i in range(20,0,-2): print(i)",
            explanation: "range(20, 0, -2) starts at 20, stops before 0 and steps by -2, generating 20, 18, 16, 14, 12, 10, 8, 6, 4, 2."
          }
        ]
      },
      {
        id: "m3-q17", number: 17, part: "coding", marks: 10, isBonus: false,
        prompt: "Using Python language and MU editor, write the following program:\n\nProgram number 3: Using turtle library draw 3 squares with length 50 beside each other",
        expectedCode: "from turtle import *\nfor i in range(3):\n    for j in range(4):\n        forward(50)\n        right(90)\n    penup()\n    forward(55)\n    pendown()",
        acceptedVariations: [
          {
            code: "import turtle\nfor i in range(3):\n    for j in range(4):\n        turtle.forward(50)\n        turtle.right(90)\n    turtle.penup()\n    turtle.forward(55)\n    turtle.pendown()",
            note: "Uses import turtle with the turtle. prefix on every function — the same drawing, valid Python."
          }
        ],
        sourceType: "EXACT", sourceId: "pc-3",
        sourceRef: "G 12 Practical revision.pdf — Program number 3 (page 2)",
        originalSourceQuestion: "Using turtle library draw 3 squares with length 50 beside each other",
        explanation: "Outer loop range(3) → 3 squares; inner loop range(4) → 4 sides each. forward(50) draws a side of 50, right(90) makes the corner. After the inner loop (indented 4 spaces, still inside the outer loop): penup(), forward(55) to move to the next square with a 5-step gap, pendown()."
      },
      {
        id: "m3-q18", number: 18, part: "coding", marks: 10, isBonus: false,
        prompt: "Using Python language and MU editor, write the following program:\n\nCreate an empty list with name x, then fill it by append function with 3 elements entered by the user using the input function, then print the list.",
        expectedCode: "x=[]\nfor i in range(3):\n    x.append(int(input(\"enter the element \")))\nprint(x)",
        acceptedVariations: [],
        acceptPatterns: [
          {
            regex: "^x\\s*=\\s*\\[\\s*\\]\\s*\\nfor\\s+[A-Za-z_]\\w*\\s+in\\s+range\\s*\\(\\s*3\\s*\\)\\s*:\\s*\\n[ \\t]+x\\.append\\s*\\(\\s*int\\s*\\(\\s*input\\s*\\(\\s*(['\"]).*?\\1\\s*\\)\\s*\\)\\s*\\)\\s*\\nprint\\s*\\(\\s*x\\s*\\)$",
            note: "Same structure as the revision code with 3 elements. Any prompt message inside input(...) is accepted because the question does not specify the message text."
          }
        ],
        sourceType: "MODIFIED", sourceId: "pc-5",
        sourceRef: "G 12 Practical revision.pdf — Program number 5 (page 3), range changed from 4 to 3 elements and the prompt clarified to use input()",
        originalSourceQuestion: "Create an empty list with name x ,then fill it by append function with the following elements (5 ,9 , 8 , 20) , then print the list → Code 5 reads 4 values with input()",
        explanation: "Original Code 5 creates x=[], loops for i in range(4), and runs x.append(int(input(\"enter the element \"))) before print(x). Here only 3 elements are requested, so range(3) is used. The three nested calls work from inside out: input reads text → int converts it to a whole number → append adds it to x."
      },
      {
        id: "m3-q19", number: 19, part: "coding", marks: 10, isBonus: true,
        prompt: "Bonus Question: Using PIL library open the image with name rose and display it",
        expectedCode: "from PIL import Image\nimg = Image.open(\"rose.jpg\")\nimg.show()",
        acceptedVariations: [],
        acceptPatterns: [
          {
            regex: "^from\\s+PIL\\s+import\\s+Image\\s*\\n([A-Za-z_]\\w*)\\s*=\\s*Image\\.open\\(\\s*(['\"])rose\\.jpg\\2\\s*\\)\\s*\\n\\1\\.show\\(\\s*\\)$",
            note: "Uses any valid variable name consistently (for example image = Image.open(\"rose.jpg\") then image.show()). The file name must be \"rose.jpg\"."
          }
        ],
        sourceType: "MODIFIED", sourceId: "pc-8",
        sourceRef: "G 12 Practical revision.pdf — Program number 8 (page 4), image name changed from flower to rose",
        originalSourceQuestion: "Using PIL library open the image with name flower and display it → from PIL import Image / img = Image.open(\"flower.jpg\") / img.show()",
        explanation: "Same three lines as Code 8, with the image name changed from flower to rose: from PIL import Image; img = Image.open(\"rose.jpg\"); img.show(). The file name needs the .jpg extension."
      }
    ]
  }
];

/* Keep the extracted source material separate from the generated exam papers. */
const questionBank = {
  worksheet: worksheetSource,
  practicalCodes: practicalCodes,
  examModels: []
};

/* ---------------------- helper: source mix per model ---------------------- */
function getSourceMix(model) {
  const counts = { EXACT: 0, MODIFIED: 0, CONVERTED: 0, PREDICTED: 0, total: 0 };
  model.questions.forEach((q) => {
    if (q.part === "matching") {
      q.pairs.forEach((p) => {
        counts[p.sourceType] = (counts[p.sourceType] || 0) + 1;
        counts.total += 1;
      });
    } else {
      counts[q.sourceType] = (counts[q.sourceType] || 0) + 1;
      counts.total += 1;
    }
  });
  return counts;
}

function getSimulatorSourceMix() {
  const total = { EXACT: 0, MODIFIED: 0, CONVERTED: 0, PREDICTED: 0, total: 0 };
  examModels.forEach((m) => {
    const mix = getSourceMix(m);
    ["EXACT", "MODIFIED", "CONVERTED", "PREDICTED", "total"].forEach((k) => { total[k] += mix[k]; });
  });
  return total;
}

/* Teacher-style analysis extracted from old chapter test/page1.jpg + page2.jpg */
SOURCE_META.oldTest.patterns = [
  {
    title: "True / False",
    detail: "The old test had 10 statements. Seven were copied word-for-word from the worksheet style's True/False section, and three were completion sentences rewritten as statements (“The symbol % is used to get the remainder of a division”, “== is one of the comparison operators and it means equal”, and the sentence about the import command). The false statements came from the worksheet's false statements (Word cannot interpret Python, left(90) turns right, turtle for calculations)."
  },
  {
    title: "Complete / choose from brackets",
    detail: "The old test gave a word bank in brackets and 7 sentences with one blank each. Each sentence is a definition copied almost word-for-word from the worksheet, and every word-bank item is a short term (turtle, For loop, float, Left( ), print( ), if, *)."
  },
  {
    title: "Write a line of code",
    detail: "The old test asked 3 short coding items: move the turtle 100 steps and turn right 90°; declare a list named price with (6,8,7,9); sort the list and print it. The values and list name were changed from the worksheet version — the command structure stayed the same."
  },
  {
    title: "Matching",
    detail: "The old test had 4 rows: column A listed Python/turtle commands and methods, and column B listed short descriptions. These pairs came straight from the worksheet's matching section."
  },
  {
    title: "Difficulty & wording",
    detail: "Questions are recall-based and direct. Grammar is kept simple and sometimes copied exactly as written in the worksheet (for example “The python is considered as…”). No trick questions beyond changing one word, value, or variable name."
  }
];

/* Final bank object (source material + generated exam papers, kept separate) */
questionBank.examModels = examModels;
questionBank.getSourceMix = getSourceMix;
questionBank.getSimulatorSourceMix = getSimulatorSourceMix;
