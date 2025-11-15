const questions = [
  {
    code: "Python-1",
    question: "Who created Python and when was it first released?",
    options: {
      a: "James Gosling, 1995",
      b: "Guido van Rossum, 1991",
      c: "Dennis Ritchie, 1972",
      d: "Bjarne Stroustrup, 1985"
    },
    correct: "b"
  },
  {
    code: "Python-2",
    question: "What does it mean that Python is an “interpreted” language?",
    options: {
      a: "It converts code to machine language before execution",
      b: "It executes code line by line without compilation",
      c: "It must be compiled manually each time before running",
      d: "It can only be executed inside a web browser"
    },
    correct: "b"
  },
  {
    code: "Python-3",
    question: "Which of the following is not a real-world use of Python mentioned in the lesson?",
    options: {
      a: "Web development",
      b: "Data science",
      c: "Mobile hardware manufacturing",
      d: "Artificial Intelligence"
    },
    correct: "c"
  },
  {
    code: "Python-4",
    question: "What will be the output of the following code? name = \"Rani\" print(\"Welcome to Python,\", name)",
    options: {
      a: "Welcome Python Rani",
      b: "Welcome to Python, Rani",
      c: "\"Welcome to Python,\" name",
      d: "Error: Invalid Syntax"
    },
    correct: "b"
  },
  {
    code: "Python-5",
    question: "Why is Python considered beginner-friendly?",
    options: {
      a: "It uses complex syntax for flexibility",
      b: "It is written in assembly language",
      c: "It has a readable, English-like syntax",
      d: "It only runs on Windows"
    },
    correct: "c"
  },

  // ===== Python Part 2 =====

  {
    code: "Python-6",
    question: "What is one of the guiding principles of the Zen of Python?",
    options: {
      a: "Complex is better than simple",
      b: "Readability counts",
      c: "Code first, think later",
      d: "Braces are better than indentation"
    },
    correct: "b"
  },
  {
    code: "Python-7",
    question: "How does Python define code blocks?",
    options: {
      a: "Using braces {}",
      b: "Using indentation",
      c: "Using semicolons",
      d: "Using the end keyword"
    },
    correct: "b"
  },
  {
    code: "Python-8",
    question: "What happens if you write code without proper indentation in Python?",
    options: {
      a: "It automatically adjusts indentation",
      b: "It ignores indentation and runs normally",
      c: "It shows an indentation error",
      d: "It converts code into one line"
    },
    correct: "c"
  },
  {
    code: "Python-9",
    question: "What is true about Python variables?",
    options: {
      a: "They are not case-sensitive",
      b: "Variable names must be declared with their data type",
      c: "They are case-sensitive",
      d: "Variables must always start with a capital letter"
    },
    correct: "c"
  },
  {
    code: "Python-10",
    question: "Which of the following statements is true for programmers coming from other languages?",
    options: {
      a: "Python requires semicolons at the end of each line",
      b: "Python replaces braces with indentation",
      c: "Python uses switch statements instead of elif",
      d: "Python needs type declarations for all variables"
    },
    correct: "b"
  },

  // ===== Python Part 3 =====

  {
    code: "Python-11",
    question: "What is true about Python variables?",
    options: {
      a: "They must be declared with a data type",
      b: "They are dynamically typed",
      c: "Their type cannot change once assigned",
      d: "They must be defined before importing modules"
    },
    correct: "b"
  },
  {
    code: "Python-12",
    question: "What will be the output of the following code? age = \"25\" print(int(age) + 5)",
    options: {
      a: "25",
      b: "30",
      c: "\"255\"",
      d: "Error: cannot convert string"
    },
    correct: "b"
  },
  {
    code: "Python-13",
    question: "Which of the following correctly matches the data type with its example?",
    options: {
      a: "float → \"3.14\"",
      b: "tuple → [1, 2, 3]",
      c: "dict → {\"name\": \"Aman\"}",
      d: "list → (1, 2, 3)"
    },
    correct: "c"
  },
  {
    code: "Python-14",
    question: "Which data type is immutable in Python?",
    options: {
      a: "list",
      b: "tuple",
      c: "dict",
      d: "bool"
    },
    correct: "b"
  },
  {
    code: "Python-15",
    question: "Which real-world analogy correctly represents a data type?",
    options: {
      a: "list → name tag",
      b: "dict → contact book",
      c: "int → measuring sugar",
      d: "str → light switch"
    },
    correct: "b"
  },

  // ===== Python Part 4 =====

  {
    code: "Python-16",
    question: "What keyword is used in Python for multiple condition checks instead of switch-case?",
    options: {
      a: "elseif",
      b: "elif",
      c: "else if",
      d: "case"
    },
    correct: "b"
  },
  {
    code: "Python-17",
    question: "What will the following code output? age = 18 ... print(\"You can vote!\")",
    options: {
      a: "Too young to vote",
      b: "Error: Missing parentheses",
      c: "You can vote!",
      d: "None"
    },
    correct: "c"
  },
  {
    code: "Python-18",
    question: "Which of the following statements about Python’s if-else syntax is correct?",
    options: {
      a: "Parentheses are mandatory around conditions",
      b: "Indentation defines the code block",
      c: "Braces {} are required",
      d: "Conditions must always return integers"
    },
    correct: "b"
  },
  {
    code: "Python-19",
    question: "In a nested if statement, when is the inner if block executed?",
    options: {
      a: "Always",
      b: "Only if the outer condition is True",
      c: "Only if both conditions are False",
      d: "When indentation is ignored"
    },
    correct: "b"
  },
  {
    code: "Python-20",
    question: "What will be the output of this code? marks = 85 ... print(\"B Grade\")",
    options: {
      a: "A Grade",
      b: "B Grade",
      c: "Keep learning!",
      d: "Error"
    },
    correct: "b"
  },

  // ===== Python Part 5 =====

  {
    code: "Python-21",
    question: "What will be the output of this code? for i in range(3): print(i)",
    options: {
      a: "1 2 3",
      b: "0 1 2",
      c: "0 1 2 3",
      d: "Error"
    },
    correct: "b"
  },
  {
    code: "Python-22",
    question: "What does the break statement do inside a loop?",
    options: {
      a: "Restarts the loop",
      b: "Ends the current iteration",
      c: "Stops the entire loop",
      d: "Skips the next iteration"
    },
    correct: "c"
  },
  {
    code: "Python-23",
    question: "What will continue do in a loop?",
    options: {
      a: "Stop the loop entirely",
      b: "Skip the current iteration and continue with the next",
      c: "Restart the whole loop",
      d: "Pause the loop"
    },
    correct: "b"
  },
  {
    code: "Python-24",
    question: "How many times will this loop run? while count < 3 ...",
    options: {
      a: "2",
      b: "3",
      c: "4",
      d: "Infinite"
    },
    correct: "b"
  },
  {
    code: "Python-25",
    question: "Why are loops useful in programming?",
    options: {
      a: "To slow down execution",
      b: "To avoid code repetition and automate tasks",
      c: "To store large data",
      d: "To display syntax errors"
    },
    correct: "b"
  },

  // ===== Python Part 6 =====

  {
    code: "Python-26",
    question: "What keyword is used to define a function in Python?",
    options: {
      a: "func",
      b: "define",
      c: "def",
      d: "function"
    },
    correct: "c"
  },
  {
    code: "Python-27",
    question: "What is the purpose of the return statement in a function?",
    options: {
      a: "To display output",
      b: "To stop the program",
      c: "To send a value back to the caller",
      d: "To define a variable"
    },
    correct: "c"
  },
  {
    code: "Python-28",
    question: "What will this code output? welcome(); welcome(\"Rani\")",
    options: {
      a: "Error",
      b: "Welcome, User Welcome, Rani",
      c: "Welcome, Rani Welcome, User",
      d: "Only prints once"
    },
    correct: "b"
  },
  {
    code: "Python-29",
    question: "What is an advantage of using functions?",
    options: {
      a: "They increase repetition",
      b: "They make code modular and reusable",
      c: "They make debugging harder",
      d: "They must always return values"
    },
    correct: "b"
  },
  {
    code: "Python-30",
    question: "In Python, function parameters are written inside:",
    options: {
      a: "Square brackets",
      b: "Curly braces",
      c: "Parentheses",
      d: "Angle brackets"
    },
    correct: "c"
  },

  // ===== Python Part 7 =====

  {
    code: "Python-31",
    question: "What is the main difference between a list and a tuple?",
    options: {
      a: "Lists are ordered, tuples are not",
      b: "Lists are immutable, tuples are mutable",
      c: "Lists are mutable, tuples are immutable",
      d: "Both are mutable"
    },
    correct: "c"
  },
  {
    code: "Python-32",
    question: "What will this code output? fruits.append(\"orange\")",
    options: {
      a: "['apple', 'banana', 'cherry']",
      b: "['apple', 'banana']",
      c: "['apple', 'banana', 'cherry', 'orange']",
      d: "Error"
    },
    correct: "c"
  },
  {
    code: "Python-33",
    question: "Which method removes the last item from a list?",
    options: {
      a: "remove()",
      b: "pop()",
      c: "delete()",
      d: "discard()"
    },
    correct: "b"
  },
  {
    code: "Python-34",
    question: "What will colors[1] return if colors = (\"red\", \"green\", \"blue\")?",
    options: {
      a: "red",
      b: "green",
      c: "blue",
      d: "Error"
    },
    correct: "b"
  },
  {
    code: "Python-35",
    question: "When should you use a tuple instead of a list?",
    options: {
      a: "When data changes frequently",
      b: "When data is constant or fixed",
      c: "When you need to sort values often",
      d: "When you want to store large datasets"
    },
    correct: "b"
  },

  // ===== Python Part 8 =====

  {
    code: "Python-36",
    question: "How are elements stored in a Python dictionary?",
    options: {
      a: "In a list",
      b: "As key-value pairs",
      c: "In sequential order",
      d: "As tuples only"
    },
    correct: "b"
  },
  {
    code: "Python-37",
    question: "What will this code output? print(person[\"name\"])",
    options: {
      a: "{\"name\": \"Rani\"}",
      b: "Rani",
      c: "name",
      d: "21"
    },
    correct: "b"
  },
  {
    code: "Python-38",
    question: "What does this code do? person[\"city\"] = \"Delhi\"",
    options: {
      a: "Deletes the city key",
      b: "Updates or adds a key-value pair",
      c: "Prints the city name",
      d: "Raises an error"
    },
    correct: "b"
  },
  {
    code: "Python-39",
    question: "Which method is used to loop through both keys and values?",
    options: {
      a: "keys()",
      b: "values()",
      c: "items()",
      d: "pairs()"
    },
    correct: "c"
  },
  {
    code: "Python-40",
    question: "Why are dictionaries useful in real-world applications?",
    options: {
      a: "They allow duplicate keys",
      b: "They store structured data like JSON",
      c: "They replace lists",
      d: "They only handle numbers"
    },
    correct: "b"
  },

  // ===== Python Part 9 =====

  {
    code: "Python-41",
    question: "What does text.upper() do if text = \"Hello\"?",
    options: {
      a: "hello",
      b: "HELLO",
      c: "HeLLo",
      d: "Error"
    },
    correct: "b"
  },
  {
    code: "Python-42",
    question: "Which statement about Python strings is true?",
    options: {
      a: "Strings are mutable",
      b: "Strings are immutable",
      c: "Strings can be changed in place with append()",
      d: "Strings always store numbers"
    },
    correct: "b"
  },
  {
    code: "Python-43",
    question: "What will len(\"Python\") return?",
    options: {
      a: "5",
      b: "6",
      c: "7",
      d: "Error"
    },
    correct: "b"
  },
  {
    code: "Python-44",
    question: "Which of these is the modern, readable way to embed variables in strings?",
    options: {
      a: "\"%s\" % name",
      b: "string concatenation with +",
      c: "f-strings",
      d: "format() only"
    },
    correct: "c"
  },
  {
    code: "Python-45",
    question: "What does word[-3:] return for word = \"Programming\"?",
    options: {
      a: "\"Pro\"",
      b: "\"ing\"",
      c: "\"ram\"",
      d: "\"g\""
    },
    correct: "b"
  },

  // ===== Python Part 10 =====

  {
    code: "Python-46",
    question: "What type does input() return by default?",
    options: {
      a: "int",
      b: "float",
      c: "str",
      d: "bool"
    },
    correct: "c"
  },
  {
    code: "Python-47",
    question: "How do you read an integer from the user?",
    options: {
      a: "int(input())",
      b: "input(int())",
      c: "float(input())",
      d: "input().int()"
    },
    correct: "a"
  },
  {
    code: "Python-48",
    question: "What should you do before converting user input to a number?",
    options: {
      a: "Nothing — conversion always succeeds",
      b: "Validate or handle exceptions",
      c: "Only accept empty input",
      d: "Convert using str() first"
    },
    correct: "b"
  },
  {
    code: "Python-49",
    question: "Which example makes a simple calculator sum two user-entered integers?",
    options: {
      a: "num1 = input(); num2 = input(); print(num1+num2)",
      b: "num1 = int(input()); num2 = int(input()); print(num1+num2)",
      c: "num1 = float(input()); num2 = input(); print(num1-num2)",
      d: "print(input()+input())"
    },
    correct: "b"
  },
  {
    code: "Python-50",
    question: "If the user types 25 at input(), what is true for x = input()?",
    options: {
      a: "x is integer 25",
      b: "x is float 25.0",
      c: "x is string \"25\"",
      d: "x is boolean True"
    },
    correct: "c"
  },

  {
    code: "Python-51",
    question: "What is the result of 10 // 3 in Python?",
    options: {
      a: "3.3333",
      b: "3",
      c: "4",
      d: "1"
    },
    correct: "b"
  },
  {
    code: "Python-52",
    question: "Which operator gives the remainder of a division?",
    options: {
      a: "//",
      b: "%",
      c: "/",
      d: "**"
    },
    correct: "b"
  },
  {
    code: "Python-53",
    question: "What does a ** b compute?",
    options: {
      a: "a times b",
      b: "a to the power of b",
      c: "integer division",
      d: "bitwise XOR"
    },
    correct: "b"
  },
  {
    code: "Python-54",
    question: "What is the result of 5 > 3 and 2 < 1?",
    options: {
      a: "True",
      b: "False",
      c: "1",
      d: "Error"
    },
    correct: "b"
  },
  {
    code: "Python-55",
    question: "Which operator checks equality?",
    options: {
      a: "=",
      b: "==",
      c: "===",
      d: ":="
    },
    correct: "b"
  },
  {
    code: "Python-56",
    question: "What does this code print? for n in [1,2,3]: if n % 2 == 0: print('even') else: print('odd')",
    options: {
      a: "even odd even",
      b: "odd even odd",
      c: "1 2 3",
      d: "Error"
    },
    correct: "b"
  },
  {
    code: "Python-57",
    question: "What is the sum printed by total = 0; for i in range(1, 4): total += i; print(total)",
    options: {
      a: "3",
      b: "6",
      c: "4",
      d: "7"
    },
    correct: "b"
  },
  {
    code: "Python-58",
    question: "How do you filter items meeting a condition into a list?",
    options: {
      a: "Using append inside a loop with an if check",
      b: "Using break in the loop",
      c: "Using continue always",
      d: "Using recursion only"
    },
    correct: "a"
  },
  {
    code: "Python-59",
    question: "Which combination best describes loops + conditions?",
    options: {
      a: "Loops for decisions, conditions for repetition",
      b: "Conditions stop Python from running",
      c: "Loops repeat actions and conditions make decisions inside them",
      d: "They are unrelated"
    },
    correct: "c"
  },
  {
    code: "Python-60",
    question: "Given scores = [90,55,76], what will this code produce? passed = []; for s in scores: if s >= 60: passed.append(s); print(passed)",
    options: {
      a: "[]",
      b: "[90, 55, 76]",
      c: "[90, 76]",
      d: "[55]"
    },
    correct: "c"
  },
  {
    code: "Python-61",
    question: "Which block is used to catch errors in Python?",
    options: {
      a: "try",
      b: "catch",
      c: "except",
      d: "finally"
    },
    correct: "c"
  },
  {
    code: "Python-62",
    question: "What will happen if dividing by zero inside a try block?",
    options: {
      a: "Program exits immediately",
      b: "A ZeroDivisionError is raised and can be handled in except",
      c: "Python ignores the error",
      d: "It returns None"
    },
    correct: "b"
  },
  {
    code: "Python-63",
    question: "Which block always executes whether an exception occurred or not?",
    options: {
      a: "try",
      b: "except",
      c: "finally",
      d: "else"
    },
    correct: "c"
  },
  {
    code: "Python-64",
    question: "Which except would catch any exception?",
    options: {
      a: "except ValueError:",
      b: "except ZeroDivisionError:",
      c: "except Exception as e:",
      d: "except: with no Exception"
    },
    correct: "c"
  },
  {
    code: "Python-65",
    question: "Why use exception handling with input conversion?",
    options: {
      a: "To make code slower",
      b: "To gracefully handle invalid user input",
      c: "To avoid writing functions",
      d: "To change input type automatically"
    },
    correct: "b"
  },
  {
    code: "Python-66",
    question: "Which mode opens a file for writing (and truncates existing content)?",
    options: {
      a: "\"r\"",
      b: "\"w\"",
      c: "\"a\"",
      d: "\"x\""
    },
    correct: "b"
  },
  {
    code: "Python-67",
    question: "What is the safe way to open files that ensures they are closed automatically?",
    options: {
      a: "open(...) and forget close()",
      b: "with open(...) as file:",
      c: "try: open(...) finally: pass",
      d: "Using print(file)"
    },
    correct: "b"
  },
  {
    code: "Python-68",
    question: "How do you import the math module to use sqrt()?",
    options: {
      a: "import math; math.sqrt(16)",
      b: "from math import sqrt; sqrt(16)",
      c: "Both a and b are valid",
      d: "import sqrt from math"
    },
    correct: "c"
  },
  {
    code: "Python-69",
    question: "Which method reads the entire file content as a single string?",
    options: {
      a: "read()",
      b: "readline()",
      c: "readlines()",
      d: "fetch()"
    },
    correct: "a"
  },
  {
    code: "Python-70",
    question: "Why use modules in Python?",
    options: {
      a: "To rewrite common functions every time",
      b: "To organize and reuse code from libraries",
      c: "To make files bigger",
      d: "To avoid using functions"
    },
    correct: "b"
  },
  {
    code: "Python-71",
    question: "Given the calculate_grade function in the example, what grade does a score of 85 return?",
    options: {
      a: "A",
      b: "B",
      c: "C",
      d: "F"
    },
    correct: "b"
  },
  {
    code: "Python-72",
    question: "What data structure holds student names and scores in the example?",
    options: {
      a: "list",
      b: "tuple",
      c: "dict",
      d: "set"
    },
    correct: "c"
  },
  {
    code: "Python-73",
    question: "How do you iterate over keys and values in a dictionary?",
    options: {
      a: "for item in dict:",
      b: "for key, value in dict.items():",
      c: "for key in dict.values():",
      d: "for key in dict.keys():"
    },
    correct: "b"
  },
  {
    code: "Python-74",
    question: "If score = 58, what grade does the example function return?",
    options: {
      a: "A",
      b: "B",
      c: "C",
      d: "F"
    },
    correct: "d"
  },
  {
    code: "Python-75",
    question: "What programming concepts does this mini project combine?",
    options: {
      a: "Only functions",
      b: "Functions, conditionals, loops, and dictionaries",
      c: "Only file handling",
      d: "Only modules and imports"
    },
    correct: "b"
  },
  {
    code: "Python-76",
    question: "What is the primary purpose of a class in Python?",
    options: {
      a: "To execute loops efficiently",
      b: "To serve as a blueprint for creating objects",
      c: "To replace global variables",
      d: "To store multiple functions together"
    },
    correct: "b"
  },
  {
    code: "Python-77",
    question: "What is the role of the __init__ method in a class?",
    options: {
      a: "It is called when the object is deleted",
      b: "It initializes the class variables",
      c: "It runs automatically when an object is created",
      d: "It defines static methods"
    },
    correct: "c"
  },
  {
    code: "Python-78",
    question: "What does the keyword self represent inside a class method?",
    options: {
      a: "The class itself",
      b: "The parent class",
      c: "The current instance of the class",
      d: "A static variable"
    },
    correct: "c"
  },
  {
    code: "Python-79",
    question: "Which decorator is used to define methods that belong to the class rather than instances?",
    options: {
      a: "@staticmethod",
      b: "@property",
      c: "@classmethod",
      d: "@abstractmethod"
    },
    correct: "c"
  },
  {
    code: "Python-80",
    question: "Why is it beneficial to start small when designing classes?",
    options: {
      a: "It avoids syntax errors",
      b: "It ensures faster execution",
      c: "It keeps the design focused and flexible for future growth",
      d: "It prevents multiple inheritance"
    },
    correct: "c"
  },
  {
    code: "Python-81",
    question: "What does inheritance primarily help achieve?",
    options: {
      a: "Faster execution of loops",
      b: "Code reuse and logical hierarchy",
      c: "Automatic garbage collection",
      d: "Function overloading"
    },
    correct: "b"
  },
  {
    code: "Python-82",
    question: "What is the purpose of the super() function?",
    options: {
      a: "To delete a superclass",
      b: "To access methods and attributes from the parent class",
      c: "To create new instances",
      d: "To initialize class variables"
    },
    correct: "b"
  },
  {
    code: "Python-83",
    question: "What term describes calling the same method name on different object types and getting different results?",
    options: {
      a: "Abstraction",
      b: "Encapsulation",
      c: "Polymorphism",
      d: "Overloading"
    },
    correct: "c"
  },
  {
    code: "Python-84",
    question: "What is the better design choice when classes share behavior but not identity?",
    options: {
      a: "Inheritance",
      b: "Encapsulation",
      c: "Composition",
      d: "Abstraction"
    },
    correct: "c"
  },
  {
    code: "Python-85",
    question: "What is a potential risk of deep inheritance hierarchies?",
    options: {
      a: "Improved readability",
      b: "Faster execution",
      c: "Brittleness and complexity",
      d: "Simplified debugging"
    },
    correct: "c"
  },
  {
    code: "Python-86",
    question: "What is the main purpose of encapsulation?",
    options: {
      a: "To hide implementation details and protect data",
      b: "To make code faster",
      c: "To support multiple inheritance",
      d: "To reduce function calls"
    },
    correct: "a"
  },
  {
    code: "Python-87",
    question: "What does a double underscore (__) before an attribute name do?",
    options: {
      a: "Makes it read-only",
      b: "Causes name mangling to limit external access",
      c: "Makes it global",
      d: "Declares it as a static variable"
    },
    correct: "b"
  },
  {
    code: "Python-88",
    question: "What does abstraction emphasize in design?",
    options: {
      a: "Exposing all internal logic",
      b: "Hiding internal details and showing only essential features",
      c: "Improving speed",
      d: "Writing fewer classes"
    },
    correct: "b"
  },
  {
    code: "Python-89",
    question: "What happens if you change internal logic but keep the same interface?",
    options: {
      a: "It breaks existing code",
      b: "It requires inheritance",
      c: "It preserves compatibility",
      d: "It requires recompilation"
    },
    correct: "c"
  },
  {
    code: "Python-90",
    question: "Which naming convention indicates “protected” intent in Python?",
    options: {
      a: "Double underscore",
      b: "Camel case",
      c: "Single underscore prefix",
      d: "Uppercase letters"
    },
    correct: "c"
  },
  {
    code: "Python-91",
    question: "What makes generators more memory-efficient than lists?",
    options: {
      a: "They store all data at once",
      b: "They produce items one at a time when needed",
      c: "They use global variables",
      d: "They pre-load data into memory"
    },
    correct: "b"
  },
  {
    code: "Python-92",
    question: "What methods must a class implement to be considered an iterator?",
    options: {
      a: "__iter__() and __next__()",
      b: "__init__() and __call__()",
      c: "__len__() and __getitem__()",
      d: "__start__() and __stop__()"
    },
    correct: "a"
  },
  {
    code: "Python-93",
    question: "What keyword is used to produce values from a generator function?",
    options: {
      a: "return",
      b: "pass",
      c: "yield",
      d: "break"
    },
    correct: "c"
  },
  {
    code: "Python-94",
    question: "What happens when an iterator runs out of values?",
    options: {
      a: "It returns None",
      b: "It raises StopIteration",
      c: "It loops again",
      d: "It resets automatically"
    },
    correct: "b"
  },
  {
    code: "Python-95",
    question: "When should you prefer generators over regular functions?",
    options: {
      a: "When you need all data at once",
      b: "When data size is small",
      c: "When working with large or streaming data",
      d: "When performance isn’t important"
    },
    correct: "c"
  },
  {
    code: "Python-96",
    question: "What is a decorator in Python?",
    options: {
      a: "A built-in variable",
      b: "A tool to wrap a function and modify its behavior",
      c: "A way to format strings",
      d: "A special type of list"
    },
    correct: "b"
  },
  {
    code: "Python-97",
    question: "What does a decorator typically take as input?",
    options: {
      a: "A string",
      b: "A number",
      c: "A function",
      d: "A class name"
    },
    correct: "c"
  },
  {
    code: "Python-98",
    question: "Why is functools.wraps used inside decorators?",
    options: {
      a: "To increase execution speed",
      b: "To preserve original function metadata",
      c: "To disable the decorator",
      d: "To create global variables"
    },
    correct: "b"
  },
  {
    code: "Python-99",
    question: "What symbol is used to apply a decorator in Python?",
    options: {
      a: "#",
      b: "@",
      c: "*",
      d: "&"
    },
    correct: "b"
  },
  {
    code: "Python-100",
    question: "In which scenarios are decorators especially useful?",
    options: {
      a: "When defining loops",
      b: "When handling file input",
      c: "When applying logging, caching, or access control",
      d: "When writing recursive functions"
    },
    correct: "c"
  },

  {
    code: "Python-101",
    question: "What is a module in Python?",
    options: {
      a: "A class that defines attributes",
      b: "A single Python file containing related code",
      c: "A special built-in library",
      d: "A database connection file"
    },
    correct: "b"
  },
  {
    code: "Python-102",
    question: "What does an __init__.py file signify in a directory?",
    options: {
      a: "It contains the program’s main logic",
      b: "It marks the directory as a Python package",
      c: "It executes when Python starts",
      d: "It defines the project’s version"
    },
    correct: "b"
  },
  {
    code: "Python-103",
    question: "What is a good way to avoid circular imports?",
    options: {
      a: "Import everything globally",
      b: "Combine all modules into one file",
      c: "Use local imports and clear module responsibilities",
      d: "Use wildcard imports"
    },
    correct: "c"
  },
  {
    code: "Python-104",
    question: "Why should side effects at import time be avoided?",
    options: {
      a: "They slow down the compiler",
      b: "They make module imports unpredictable",
      c: "They reduce code readability",
      d: "They are deprecated"
    },
    correct: "b"
  },
  {
    code: "Python-105",
    question: "What is a key benefit of organizing code into packages?",
    options: {
      a: "It makes the code run faster",
      b: "It prevents syntax errors",
      c: "It improves reusability and maintainability",
      d: "It removes dependency issues"
    },
    correct: "c"
  },

  {
    code: "Python-106",
    question: "What does the 'r' mode in open() do?",
    options: {
      a: "Opens a file for writing",
      b: "Opens a file for reading",
      c: "Appends to a file",
      d: "Creates a new binary file"
    },
    correct: "b"
  },
  {
    code: "Python-107",
    question: "Why is the with statement recommended for file operations?",
    options: {
      a: "It automatically compresses files",
      b: "It ensures files are closed properly",
      c: "It makes file reading faster",
      d: "It prevents syntax errors"
    },
    correct: "b"
  },
  {
    code: "Python-108",
    question: "Which module is ideal for reading and writing CSV files?",
    options: {
      a: "json",
      b: "os",
      c: "csv",
      d: "shutil"
    },
    correct: "c"
  },
  {
    code: "Python-109",
    question: "What happens when you open a file in 'w' mode?",
    options: {
      a: "It appends to the file",
      b: "It raises an error if the file exists",
      c: "It truncates the file before writing",
      d: "It opens the file in read-only mode"
    },
    correct: "c"
  },
  {
    code: "Python-110",
    question: "Which library should you use for copying or moving files?",
    options: {
      a: "pathlib",
      b: "json",
      c: "shutil",
      d: "os"
    },
    correct: "c"
  },

  {
    code: "Python-111",
    question: "What does the else block in a try-except structure do?",
    options: {
      a: "Runs only if an exception occurs",
      b: "Runs only if no exception occurs",
      c: "Always runs",
      d: "Runs before the try block"
    },
    correct: "b"
  },
  {
    code: "Python-112",
    question: "What is the purpose of the finally block?",
    options: {
      a: "To handle specific exceptions",
      b: "To ensure cleanup actions always occur",
      c: "To return a value from try",
      d: "To re-raise an exception"
    },
    correct: "b"
  },
  {
    code: "Python-113",
    question: "How do you define a custom exception in Python?",
    options: {
      a: "Subclass from object",
      b: "Subclass from BaseError",
      c: "Subclass from Exception",
      d: "Use a decorator"
    },
    correct: "c"
  },
  {
    code: "Python-114",
    question: "Why should bare except: clauses be avoided?",
    options: {
      a: "They stop code from running",
      b: "They catch all exceptions, including system ones",
      c: "They slow down performance",
      d: "They cause syntax errors"
    },
    correct: "b"
  },
  {
    code: "Python-115",
    question: "What happens when raise is used inside a function?",
    options: {
      a: "It defines a variable",
      b: "It stops the function and throws an exception",
      c: "It restarts the function",
      d: "It prints an error message"
    },
    correct: "b"
  },

  {
    code: "Python-116",
    question: "Which module provides regular expression support?",
    options: {
      a: "regex",
      b: "re",
      c: "match",
      d: "pattern"
    },
    correct: "b"
  },
  {
    code: "Python-117",
    question: "What does the findall() function return?",
    options: {
      a: "First matching string",
      b: "A list of all matches",
      c: "Boolean value",
      d: "Count of matches"
    },
    correct: "b"
  },
  {
    code: "Python-118",
    question: "Why are raw strings used in regex patterns?",
    options: {
      a: "To speed up regex matching",
      b: "To avoid escaping backslashes",
      c: "To enable global search",
      d: "To make strings immutable"
    },
    correct: "b"
  },
  {
    code: "Python-119",
    question: "What is a good practice when using complex regex?",
    options: {
      a: "Avoid comments",
      b: "Use without testing",
      c: "Document and test them clearly",
      d: "Combine into one line"
    },
    correct: "c"
  },
  {
    code: "Python-120",
    question: "What should be used instead of regex for complex grammars?",
    options: {
      a: "Substitution",
      b: "String formatting",
      c: "Parser libraries",
      d: "Lambda functions"
    },
    correct: "c"
  },

  {
    code: "Python-121",
    question: "Which module is used for JSON operations?",
    options: {
      a: "pickle",
      b: "csv",
      c: "json",
      d: "marshal"
    },
    correct: "c"
  },
  {
    code: "Python-122",
    question: "Which method converts Python data to JSON text?",
    options: {
      a: "json.load()",
      b: "json.dump()",
      c: "json.encode()",
      d: "json.convert()"
    },
    correct: "b"
  },
  {
    code: "Python-123",
    question: "What data type does JSON map to in Python?",
    options: {
      a: "Tuple",
      b: "Class",
      c: "Dictionary",
      d: "Set"
    },
    correct: "c"
  },
  {
    code: "Python-124",
    question: "Why can’t JSON represent datetime directly?",
    options: {
      a: "Not strings or numbers",
      b: "JSON doesn’t support special objects",
      c: "Python restricts serialization",
      d: "Datetime requires pickling"
    },
    correct: "b"
  },
  {
    code: "Python-125",
    question: "What is good practice when consuming JSON from APIs?",
    options: {
      a: "Assume all keys are present",
      b: "Skip validation",
      c: "Validate missing or unexpected keys",
      d: "Convert everything to strings"
    },
    correct: "c"
  },

  {
    code: "Python-126",
    question: "Which command creates a new virtual environment?",
    options: {
      a: "python create env",
      b: "python -m venv env",
      c: "pip install venv",
      d: "virtualenv python"
    },
    correct: "b"
  },
  {
    code: "Python-127",
    question: "What is the purpose of activating a virtual environment?",
    options: {
      a: "To delete unused libraries",
      b: "To make global packages faster",
      c: "To install and use packages inside the environment",
      d: "To upgrade Python automatically"
    },
    correct: "c"
  },
  {
    code: "Python-128",
    question: "Which file lists installed dependencies?",
    options: {
      a: "setup.py",
      b: "dependencies.txt",
      c: "requirements.txt",
      d: "libraries.txt"
    },
    correct: "c"
  },
  {
    code: "Python-129",
    question: "What does pip do in Python?",
    options: {
      a: "Runs Python scripts",
      b: "Manages and installs packages",
      c: "Compiles Python code",
      d: "Creates environments"
    },
    correct: "b"
  },
  {
    code: "Python-130",
    question: "Why are virtual environments important for collaboration?",
    options: {
      a: "Increase Python’s speed",
      b: "Prevent dependency conflicts",
      c: "Store more files",
      d: "Enable cloud backups"
    },
    correct: "b"
  },

  {
    code: "Python-131",
    question: "What does API stand for?",
    options: {
      a: "Advanced Programming Interface",
      b: "Application Programming Interface",
      c: "Automated Program Integration",
      d: "Application Process Instruction"
    },
    correct: "b"
  },
  {
    code: "Python-132",
    question: "Which Python module is used for HTTP requests?",
    options: {
      a: "urllib",
      b: "requests",
      c: "httpserver",
      d: "networkx"
    },
    correct: "b"
  },
  {
    code: "Python-133",
    question: "Which format is used by REST APIs?",
    options: {
      a: "XML",
      b: "HTML",
      c: "JSON",
      d: "CSV"
    },
    correct: "c"
  },
  {
    code: "Python-134",
    question: "Which HTTP request retrieves data?",
    options: {
      a: "POST",
      b: "GET",
      c: "PUT",
      d: "DELETE"
    },
    correct: "b"
  },
  {
    code: "Python-135",
    question: "Why are APIs essential?",
    options: {
      a: "They make code faster",
      b: "They connect software to external services",
      c: "They store local files",
      d: "They compile programs"
    },
    correct: "b"
  },

  {
    code: "Python-136",
    question: "What type of database is SQLite?",
    options: {
      a: "Cloud-based",
      b: "File-based",
      c: "Network-based",
      d: "In-memory only"
    },
    correct: "b"
  },
  {
    code: "Python-137",
    question: "Which module is built-in for SQLite?",
    options: {
      a: "mysql",
      b: "database",
      c: "sqlite3",
      d: "sqlalchemy"
    },
    correct: "c"
  },
  {
    code: "Python-138",
    question: "What does SQLAlchemy provide?",
    options: {
      a: "File encryption",
      b: "Object Relational Mapping",
      c: "JSON parsing",
      d: "Command-line tools"
    },
    correct: "b"
  },
  {
    code: "Python-139",
    question: "Which method saves changes to a database?",
    options: {
      a: "commit()",
      b: "save()",
      c: "apply()",
      d: "update()"
    },
    correct: "a"
  },
  {
    code: "Python-140",
    question: "Why is persistent storage important?",
    options: {
      a: "It speeds up code",
      b: "Allows data to survive after execution",
      c: "Reduces CPU usage",
      d: "Helps debug faster"
    },
    correct: "b"
  },

  {
    code: "Python-141",
    question: "Which module handles dates and times?",
    options: {
      a: "datetime",
      b: "timeutils",
      c: "pytz",
      d: "timezone"
    },
    correct: "a"
  },
  {
    code: "Python-142",
    question: "What does strftime do?",
    options: {
      a: "Converts string to date",
      b: "Formats datetime into string",
      c: "Calculates time difference",
      d: "Parses timestamps"
    },
    correct: "b"
  },
  {
    code: "Python-143",
    question: "Which class helps calculate date differences?",
    options: {
      a: "datemath",
      b: "timedelta",
      c: "dategap",
      d: "duration"
    },
    correct: "b"
  },
  {
    code: "Python-144",
    question: "Which library manages multiple time zones?",
    options: {
      a: "pytz",
      b: "datetimezone",
      c: "tzlib",
      d: "zoned"
    },
    correct: "a"
  },
  {
    code: "Python-145",
    question: "Why is handling time correctly important?",
    options: {
      a: "For readability",
      b: "For reliable scheduling and logging",
      c: "To increase speed",
      d: "To reduce memory use"
    },
    correct: "b"
  },

  {
    code: "Python-146",
    question: "What is the purpose of the logging module?",
    options: {
      a: "Execute Python scripts",
      b: "Record program events and messages",
      c: "Store data in files",
      d: "Optimize performance"
    },
    correct: "b"
  },
  {
    code: "Python-147",
    question: "Which logging level is most severe?",
    options: {
      a: "WARNING",
      b: "ERROR",
      c: "CRITICAL",
      d: "INFO"
    },
    correct: "c"
  },
  {
    code: "Python-148",
    question: "Which command sets up basic logging?",
    options: {
      a: "logging.init()",
      b: "logging.setup()",
      c: "logging.basicConfig()",
      d: "logging.start()"
    },
    correct: "c"
  },
  {
    code: "Python-149",
    question: "Which Python tool allows interactive debugging?",
    options: {
      a: "logview",
      b: "traceback",
      c: "pdb",
      d: "monitor"
    },
    correct: "c"
  },
  {
    code: "Python-150",
    question: "Why is logging better than print statements?",
    options: {
      a: "It executes faster",
      b: "Automatically fixes bugs",
      c: "Saves structured information to files",
      d: "Requires less code"
    },
    correct: "c"
  },

  {
    code: "Python-151",
    question: "What is the main goal of unit testing?",
    options: {
      a: "To check the entire program’s performance",
      b: "To verify small, individual pieces of code work correctly",
      c: "To design user interfaces",
      d: "To deploy applications"
    },
    correct: "b"
  },
  {
    code: "Python-152",
    question: "Which module in Python provides unit testing functionality?",
    options: {
      a: "pytest",
      b: "unittest",
      c: "testlib",
      d: "automation"
    },
    correct: "b"
  },
  {
    code: "Python-153",
    question: "What command runs all test cases in a project?",
    options: {
      a: "python test.py",
      b: "python unittest run",
      c: "python -m unittest",
      d: "python run tests"
    },
    correct: "c"
  },
  {
    code: "Python-154",
    question: "Why is automated testing important in software projects?",
    options: {
      a: "It reduces memory usage",
      b: "It ensures new changes don’t break existing code",
      c: "It increases code speed",
      d: "It replaces manual debugging completely"
    },
    correct: "b"
  },
  {
    code: "Python-155",
    question: "What is an advantage of having a well-tested codebase?",
    options: {
      a: "It runs faster",
      b: "It eliminates syntax errors",
      c: "It builds confidence and reliability in future changes",
      d: "It avoids version conflicts"
    },
    correct: "c"
  },

  {
    code: "Python-156",
    question: "What is the main purpose of Object-Oriented Design (OOD)?",
    options: {
      a: "To minimize code indentation",
      b: "To organize code into reusable, modular parts",
      c: "To speed up execution",
      d: "To improve GUI design"
    },
    correct: "b"
  },
  {
    code: "Python-157",
    question: "In the library system example, which class handles book-specific behavior?",
    options: {
      a: "Library",
      b: "Member",
      c: "Book",
      d: "Catalog"
    },
    correct: "c"
  },
  {
    code: "Python-158",
    question: "What is a key principle of good OOP design?",
    options: {
      a: "Hardcoding logic",
      b: "Avoiding class creation",
      c: "Separation of responsibility",
      d: "Mixing data and UI"
    },
    correct: "c"
  },
  {
    code: "Python-159",
    question: "What happens when the borrow() method in the Book class is called?",
    options: {
      a: "The book is deleted",
      b: "The available status becomes False",
      c: "The author name changes",
      d: "The book is duplicated"
    },
    correct: "b"
  },
  {
    code: "Python-160",
    question: "Why is OOP useful for scaling projects?",
    options: {
      a: "It automatically parallelizes code",
      b: "It allows features to be added without breaking old code",
      c: "It reduces memory use",
      d: "It improves console output"
    },
    correct: "b"
  },

  {
    code: "Python-161",
    question: "What does the map() function do?",
    options: {
      a: "Filters elements based on a condition",
      b: "Combines multiple lists",
      c: "Applies a function to every item in an iterable",
      d: "Sorts data"
    },
    correct: "c"
  },
  {
    code: "Python-162",
    question: "Which function filters elements meeting a specific condition?",
    options: {
      a: "map()",
      b: "filter()",
      c: "reduce()",
      d: "sort()"
    },
    correct: "b"
  },
  {
    code: "Python-163",
    question: "What module provides the reduce() function?",
    options: {
      a: "functools",
      b: "itertools",
      c: "operator",
      d: "math"
    },
    correct: "a"
  },
  {
    code: "Python-164",
    question: "Functional programming emphasizes:",
    options: {
      a: "Mutating global variables",
      b: "Transforming data through pure functions",
      c: "Object inheritance",
      d: "Debugging with print statements"
    },
    correct: "b"
  },
  {
    code: "Python-165",
    question: "Why is functional programming useful in data pipelines?",
    options: {
      a: "It improves UI design",
      b: "It allows concise, efficient data transformations",
      c: "It prevents recursion",
      d: "It compiles faster"
    },
    correct: "b"
  },

  {
    code: "Python-166",
    question: "What is a lambda function in Python?",
    options: {
      a: "A named reusable function",
      b: "A one-line anonymous function",
      c: "A decorator",
      d: "A loop structure"
    },
    correct: "b"
  },
  {
    code: "Python-167",
    question: "Which of the following is a valid lambda example?",
    options: {
      a: "lambda(x): return x2",
      b: "double = lambda x: x*2",
      c: "def lambda(x): x2",
      d: "return lambda(x2)"
    },
    correct: "b"
  },
  {
    code: "Python-168",
    question: "What does a list comprehension do?",
    options: {
      a: "Generates a list in a single concise line",
      b: "Sorts an existing list",
      c: "Deletes duplicates",
      d: "Converts tuples to lists"
    },
    correct: "a"
  },
  {
    code: "Python-169",
    question: "Which list comprehension creates squares of numbers 0–4?",
    options: {
      a: "[x for x in range(5)]",
      b: "[x**2 for x in range(5)]",
      c: "[x*x in range(5)]",
      d: "[square(x) for x in range(5)]"
    },
    correct: "b"
  },
  {
    code: "Python-170",
    question: "Why are lambdas and comprehensions valuable in Python?",
    options: {
      a: "They increase execution time",
      b: "They make code shorter and more expressive",
      c: "They replace loops entirely",
      d: "They improve file handling"
    },
    correct: "b"
  },

  {
    code: "Python-171",
    question: "What is a unique property of a Python set?",
    options: {
      a: "Elements are ordered",
      b: "It allows duplicates",
      c: "It stores only strings",
      d: "All elements are unique"
    },
    correct: "d"
  },
  {
    code: "Python-172",
    question: "Which data structure follows the LIFO principle?",
    options: {
      a: "Queue",
      b: "Stack",
      c: "Heap",
      d: "Dictionary"
    },
    correct: "b"
  },
  {
    code: "Python-173",
    question: "What module provides efficient queue implementations?",
    options: {
      a: "listlib",
      b: "collections",
      c: "queueutils",
      d: "datastruct"
    },
    correct: "b"
  },
  {
    code: "Python-174",
    question: "Which module handles heaps in Python?",
    options: {
      a: "heapq",
      b: "math",
      c: "bisect",
      d: "sortedcontainers"
    },
    correct: "a"
  },
  {
    code: "Python-175",
    question: "Why is choosing the right data structure important?",
    options: {
      a: "It improves graphical output",
      b: "It defines how efficiently your program solves problems",
      c: "It reduces syntax errors",
      d: "It ensures more readable comments"
    },
    correct: "b"
  },

  {
    code: "Python-176",
    question: "Which module is used in Python to move or rename files?",
    options: {
      a: "PyPDF2",
      b: "os",
      c: "shutil",
      d: "openpyxl"
    },
    correct: "c"
  },
  {
    code: "Python-177",
    question: "What is the purpose of the PdfMerger class in PyPDF2?",
    options: {
      a: "To split PDF files",
      b: "To merge multiple PDF files",
      c: "To compress PDF files",
      d: "To convert PDF to text"
    },
    correct: "b"
  },
  {
    code: "Python-178",
    question: "Which Python module automates Excel tasks?",
    options: {
      a: "xlrd",
      b: "openpyxl",
      c: "csv",
      d: "xlsxwriter"
    },
    correct: "b"
  },
  {
    code: "Python-179",
    question: "What does Image.thumbnail() do in Pillow?",
    options: {
      a: "Crops the image",
      b: "Converts it to grayscale",
      c: "Resizes it proportionally",
      d: "Adds a watermark"
    },
    correct: "c"
  },
  {
    code: "Python-180",
    question: "What is the main advantage of file automation in Python?",
    options: {
      a: "Faster graphics rendering",
      b: "Manual error correction",
      c: "Increased manual control",
      d: "Saving time and reducing human error"
    },
    correct: "d"
  },

  {
    code: "Python-181",
    question: "Which list stores command-line arguments in Python?",
    options: {
      a: "os.args",
      b: "sys.argv",
      c: "cmd.line",
      d: "arg.input"
    },
    correct: "b"
  },
  {
    code: "Python-182",
    question: "What does sys.argv[0] represent?",
    options: {
      a: "The first argument entered",
      b: "The script’s filename",
      c: "The total number of arguments",
      d: "The Python version"
    },
    correct: "b"
  },
  {
    code: "Python-183",
    question: "Which module helps create structured command-line interfaces?",
    options: {
      a: "cmd",
      b: "argparse",
      c: "cli",
      d: "options"
    },
    correct: "b"
  },
  {
    code: "Python-184",
    question: "What happens when you run python greet.py Aman using argparse?",
    options: {
      a: "It prints 'Hello Aman'",
      b: "It throws an error",
      c: "It lists arguments only",
      d: "It saves the input to a file"
    },
    correct: "a"
  },
  {
    code: "Python-185",
    question: "Why are command-line arguments useful?",
    options: {
      a: "They hardcode values in scripts",
      b: "They make programs dynamic and reusable",
      c: "They slow down execution",
      d: "They disable user input"
    },
    correct: "b"
  },

  {
    code: "Python-186",
    question: "Which Python library fetches raw HTML from a webpage?",
    options: {
      a: "requests",
      b: "selenium",
      c: "urllib",
      d: "flask"
    },
    correct: "a"
  },
  {
    code: "Python-187",
    question: "What does BeautifulSoup primarily do?",
    options: {
      a: "Creates websites",
      b: "Parses HTML content",
      c: "Renders CSS",
      d: "Automates browsers"
    },
    correct: "b"
  },
  {
    code: "Python-188",
    question: "Which function finds all hyperlinks in a webpage using BeautifulSoup?",
    options: {
      a: "soup.links()",
      b: "soup.find_links()",
      c: "soup.find_all('a')",
      d: "soup.href()"
    },
    correct: "c"
  },
  {
    code: "Python-189",
    question: "Which tool helps scrape JavaScript-heavy websites?",
    options: {
      a: "BeautifulSoup",
      b: "urllib",
      c: "Selenium",
      d: "Flask"
    },
    correct: "c"
  },
  {
    code: "Python-190",
    question: "What is an ethical rule for web scraping?",
    options: {
      a: "Download everything on a site",
      b: "Ignore robots.txt",
      c: "Avoid server overload and respect privacy laws",
      d: "Use multiple fake IPs"
    },
    correct: "c"
  },

  {
    code: "Python-191",
    question: "Which module in Python is used for data visualization?",
    options: {
      a: "pandas",
      b: "numpy",
      c: "matplotlib.pyplot",
      d: "requests"
    },
    correct: "c"
  },
  {
    code: "Python-192",
    question: "What does plt.xlabel('Month') do in Matplotlib?",
    options: {
      a: "Labels the Y-axis",
      b: "Labels the X-axis",
      c: "Sets the chart title",
      d: "Plots data points"
    },
    correct: "b"
  },
  {
    code: "Python-193",
    question: "What chart is created by plt.plot(x, y) by default?",
    options: {
      a: "Bar chart",
      b: "Line chart",
      c: "Scatter plot",
      d: "Pie chart"
    },
    correct: "b"
  },
  {
    code: "Python-194",
    question: "Which library simplifies statistical plotting on top of Matplotlib?",
    options: {
      a: "Seaborn",
      b: "Plotly",
      c: "NumPy",
      d: "Pandas"
    },
    correct: "a"
  },
  {
    code: "Python-195",
    question: "Why is data visualization important?",
    options: {
      a: "It replaces data cleaning",
      b: "It reduces dataset size",
      c: "It reveals patterns and insights visually",
      d: "It slows down analysis"
    },
    correct: "c"
  },

  {
    code: "Python-196",
    question: "What is a Pandas DataFrame most similar to?",
    options: {
      a: "JSON file",
      b: "Excel sheet",
      c: "Python tuple",
      d: "CSV writer"
    },
    correct: "b"
  },
  {
    code: "Python-197",
    question: "Which function loads a CSV file in Pandas?",
    options: {
      a: "pd.open_csv()",
      b: "pd.read_file()",
      c: "pd.read_csv()",
      d: "pd.load_csv()"
    },
    correct: "c"
  },
  {
    code: "Python-198",
    question: "What does df.head() return?",
    options: {
      a: "The last few rows",
      b: "The first few rows",
      c: "Column names",
      d: "File summary"
    },
    correct: "b"
  },
  {
    code: "Python-199",
    question: "Which statement filters rows where “Revenue” > 10000?",
    options: {
      a: "df.filter('Revenue' > 10000)",
      b: "df[df['Revenue'] > 10000]",
      c: "df['Revenue'].high()",
      d: "df.select('Revenue')"
    },
    correct: "b"
  },
  {
    code: "Python-200",
    question: "Why is Pandas widely used in data analysis?",
    options: {
      a: "It only handles JSON",
      b: "It replaces Python loops with efficient vectorized operations",
      c: "It runs only in Excel",
      d: "It focuses on graphics only"
    },
    correct: "b"
  },

  {
    code: "Python-201",
    question: "What is the core data structure provided by NumPy?",
    options: {
      a: "list",
      b: "ndarray",
      c: "dictionary",
      d: "dataframe"
    },
    correct: "b"
  },
  {
    code: "Python-202",
    question: "What is the main advantage of using NumPy over Python lists?",
    options: {
      a: "More readable syntax",
      b: "Faster computation through vectorization",
      c: "Better string handling",
      d: "Easier debugging"
    },
    correct: "b"
  },
  {
    code: "Python-203",
    question: "What does np.dot(A, B) compute?",
    options: {
      a: "Element-wise addition",
      b: "Matrix multiplication",
      c: "Element-wise division",
      d: "Scalar product only"
    },
    correct: "b"
  },
  {
    code: "Python-204",
    question: "Which of the following fields rely heavily on NumPy?",
    options: {
      a: "Web design",
      b: "Word processing",
      c: "Scientific and data computing",
      d: "Mobile development"
    },
    correct: "c"
  },
  {
    code: "Python-205",
    question: "What happens when you add two NumPy arrays of the same shape?",
    options: {
      a: "Error occurs",
      b: "Element-wise addition",
      c: "Arrays concatenate",
      d: "Only first element adds"
    },
    correct: "b"
  },

  {
    code: "Python-206",
    question: "Which Python module is commonly used for XML parsing?",
    options: {
      a: "xml.etree.ElementTree",
      b: "html.parser",
      c: "json",
      d: "csv"
    },
    correct: "a"
  },
  {
    code: "Python-207",
    question: "What does tree.getroot() return?",
    options: {
      a: "A list of all XML nodes",
      b: "The root element of the XML document",
      c: "The last child element",
      d: "The XML schema definition"
    },
    correct: "b"
  },
  {
    code: "Python-208",
    question: "What is the function of ET.SubElement()?",
    options: {
      a: "Adds a new tag as a child element",
      b: "Deletes an existing element",
      c: "Parses XML from a string",
      d: "Validates XML syntax"
    },
    correct: "a"
  },
  {
    code: "Python-209",
    question: "In which domains is XML still widely used?",
    options: {
      a: "Video editing and animation",
      b: "Finance and publishing",
      c: "Gaming and entertainment",
      d: "Graphic design"
    },
    correct: "b"
  },
  {
    code: "Python-210",
    question: "Why is learning XML handling still valuable?",
    options: {
      a: "It replaces JSON completely",
      b: "It ensures compatibility with older systems",
      c: "It’s faster than all formats",
      d: "It’s required for all databases"
    },
    correct: "b"
  },

  {
    code: "Python-211",
    question: "Which module allows creating and managing threads in Python?",
    options: {
      a: "multiprocessing",
      b: "threading",
      c: "asyncio",
      d: "concurrent"
    },
    correct: "b"
  },
  {
    code: "Python-212",
    question: "What’s the key difference between threads and processes?",
    options: {
      a: "Threads run faster but use more memory",
      b: "Threads share memory; processes have separate memory",
      c: "Processes are only for I/O tasks",
      d: "Threads require no synchronization"
    },
    correct: "b"
  },
  {
    code: "Python-213",
    question: "Which module is preferred for CPU-intensive tasks?",
    options: {
      a: "threading",
      b: "multiprocessing",
      c: "asyncio",
      d: "os"
    },
    correct: "b"
  },
  {
    code: "Python-214",
    question: "What does the join() method do in threading or multiprocessing?",
    options: {
      a: "Starts the thread",
      b: "Waits for the thread or process to finish",
      c: "Terminates all threads",
      d: "Synchronizes variables"
    },
    correct: "b"
  },
  {
    code: "Python-215",
    question: "What is one risk when using concurrency?",
    options: {
      a: "Increased execution speed",
      b: "Code duplication",
      c: "Synchronization issues",
      d: "Memory savings"
    },
    correct: "c"
  },

  {
    code: "Python-216",
    question: "Which keyword defines an asynchronous function in Python?",
    options: {
      a: "def",
      b: "async",
      c: "await",
      d: "yield"
    },
    correct: "b"
  },
  {
    code: "Python-217",
    question: "What does the await keyword do?",
    options: {
      a: "Stops the event loop",
      b: "Suspends execution until a task completes",
      c: "Starts new threads",
      d: "Terminates all coroutines"
    },
    correct: "b"
  },
  {
    code: "Python-218",
    question: "Which function starts the AsyncIO event loop?",
    options: {
      a: "asyncio.open()",
      b: "asyncio.run()",
      c: "asyncio.start()",
      d: "asyncio.execute()"
    },
    correct: "b"
  },
  {
    code: "Python-219",
    question: "AsyncIO is best suited for which type of tasks?",
    options: {
      a: "CPU-heavy calculations",
      b: "Constantly waiting I/O tasks",
      c: "GPU computations",
      d: "File compression"
    },
    correct: "b"
  },
  {
    code: "Python-220",
    question: "Which modern Python frameworks rely on AsyncIO for performance?",
    options: {
      a: "Flask and Django",
      b: "FastAPI and aiohttp",
      c: "NumPy and Pandas",
      d: "OpenCV and Matplotlib"
    },
    correct: "b"
  },

  {
    code: "Python-221",
    question: "Which API is used in the example capstone project to fetch live data?",
    options: {
      a: "Binance API",
      b: "CoinDesk API",
      c: "Yahoo Finance API",
      d: "CryptoCompare API"
    },
    correct: "b"
  },
  {
    code: "Python-222",
    question: "What database is used for storing cryptocurrency prices?",
    options: {
      a: "MySQL",
      b: "MongoDB",
      c: "SQLite",
      d: "PostgreSQL"
    },
    correct: "c"
  },
  {
    code: "Python-223",
    question: "Which library handles data analysis and manipulation in the project?",
    options: {
      a: "NumPy",
      b: "Pandas",
      c: "Matplotlib",
      d: "JSON"
    },
    correct: "b"
  },
  {
    code: "Python-224",
    question: "What library is used for visualizing price trends?",
    options: {
      a: "Seaborn",
      b: "Matplotlib",
      c: "Plotly",
      d: "Bokeh"
    },
    correct: "b"
  },
  {
    code: "Python-225",
    question: "What is the main goal of the capstone project?",
    options: {
      a: "To demonstrate Python syntax only",
      b: "To integrate APIs, databases, and visualization in one app",
      c: "To practice command-line usage",
      d: "To test web scraping"
    },
    correct: "b"
  }

];

function renderAllQuestions() {
  const container = $("#quiz-container");
  container.empty();

  questions.forEach(q => {
    let html = `
      <div class="question" data-code="${q.code}" data-correct="${q.correct}">
        <p><b>${q.code}</b>: ${q.question}</p>

        <button class="option" data-answer="a">a) ${q.options.a}</button>
        <button class="option" data-answer="b">b) ${q.options.b}</button>
        <button class="option" data-answer="c">c) ${q.options.c}</button>
        <button class="option" data-answer="d">d) ${q.options.d}</button>

        <div class="answer-display"></div>
      </div>
    `;
    container.append(html);
  });
}




$(document).on("click", ".option", function () {

  const btn = $(this);
  const qDiv = btn.closest(".question");

  const clicked = btn.data("answer");
  const correct = qDiv.data("correct");
  const code = qDiv.data("code");

  qDiv.find(".option").addClass("disabled");//diabled the options now as work is done

  
  const scoreText =clicked === correct? `(${code}, +20)`: `(${code}, -5)`;

  qDiv.find(".answer-display").text(scoreText);
});


$(document).ready(function () {
  renderAllQuestions();
});
