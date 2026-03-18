// DataQuest shared lesson and achievement content.
(() => {
  const LESSONS = {
    sql: [
      {
        unit: 'Basics', unitDesc: 'Foundation queries',
        lessons: [
          { id: 'sql_select', title: 'SELECT Basics', icon: '📋', xp: 10, time: '3 min', questions: [
            { type: 'mcq', track: 'sql', q: 'Which SQL statement is used to retrieve data from a table?', code: null,
              options: ['INSERT INTO', 'SELECT', 'UPDATE', 'DELETE'], answer: 1, explain: 'SELECT is used to query and retrieve data from database tables.' },
            { type: 'mcq', track: 'sql', q: 'What does the asterisk (*) mean in a SELECT query?',
              code: '<span class="kw">SELECT</span> * <span class="kw">FROM</span> users;',
              options: ['Select no columns', 'Select all columns', 'Multiply values', 'Count rows'], answer: 1, explain: 'SELECT * retrieves all columns from the specified table.' },
            { type: 'fill', track: 'sql', q: 'Complete the query to select all rows from the "products" table:',
              code: '<span class="kw">SELECT</span> * <span class="kw">FROM</span> ____;', answer: 'products', explain: 'FROM specifies the table name to retrieve data from.' },
            { type: 'mcq', track: 'sql', q: 'Which clause filters rows in a SELECT query?',
              options: ['ORDER BY', 'GROUP BY', 'WHERE', 'HAVING'], answer: 2, explain: 'WHERE filters individual rows based on a condition before grouping.' },
          ]},
          { id: 'sql_where', title: 'WHERE Clause', icon: '🔍', xp: 10, time: '4 min', questions: [
            { type: 'mcq', track: 'sql', q: 'What does this query return?',
              code: '<span class="kw">SELECT</span> name, age <span class="kw">FROM</span> users\n<span class="kw">WHERE</span> age > <span class="num">25</span>;',
              options: ['Users where age < 25', 'Users where age = 25', 'Users where age > 25', 'All users'], answer: 2, explain: 'The > operator selects rows where age is strictly greater than 25.' },
            { type: 'fill', track: 'sql', q: 'Complete the query to get users from "New York":',
              code: '<span class="kw">SELECT</span> * <span class="kw">FROM</span> users\n<span class="kw">WHERE</span> city = ____<span class="str">\'New York\'</span>____;\n<span class="cm">-- Hint: use single quotes</span>',
              answer: "'New York'", altAnswers: ['New York', '"New York"'],
              explain: 'String values in SQL must be wrapped in single quotes.' },
            { type: 'mcq', track: 'sql', q: 'Which operator checks if a value is within a list?',
              options: ['BETWEEN', 'LIKE', 'IN', 'EXISTS'], answer: 2, explain: 'IN lets you specify multiple values: WHERE city IN (\'NYC\', \'LA\')' },
          ]},
          { id: 'sql_order', title: 'ORDER BY & LIMIT', icon: '↕️', xp: 10, time: '3 min', questions: [
            { type: 'mcq', track: 'sql', q: 'What does DESC mean in ORDER BY?',
              options: ['Alphabetical order', 'Ascending order', 'Descending order', 'Random order'], answer: 2, explain: 'DESC sorts results in descending order (highest to lowest / Z to A).' },
            { type: 'fill', track: 'sql', q: 'Complete the query to get the top 5 highest paid employees:',
              code: '<span class="kw">SELECT</span> name, salary <span class="kw">FROM</span> employees\n<span class="kw">ORDER BY</span> salary <span class="kw">DESC</span>\n<span class="kw">LIMIT</span> ____;',
              answer: '5', explain: 'LIMIT restricts the number of rows returned.' },
            { type: 'mcq', track: 'sql', q: 'Which keyword skips the first N rows in PostgreSQL?',
              options: ['SKIP', 'OFFSET', 'START', 'FROM'], answer: 1, explain: 'OFFSET skips a number of rows. Used with LIMIT for pagination.' },
          ]},
        ]
      },
      {
        unit: 'Aggregates', unitDesc: 'COUNT, SUM, AVG and more',
        lessons: [
          { id: 'sql_agg', title: 'Aggregate Functions', icon: '🔢', xp: 15, time: '5 min', questions: [
            { type: 'mcq', track: 'sql', q: 'Which function counts the number of rows?',
              options: ['SUM()', 'AVG()', 'COUNT()', 'MAX()'], answer: 2, explain: 'COUNT() returns the number of rows matching the query.' },
            { type: 'fill', track: 'sql', q: 'Complete the query to find the average salary:',
              code: '<span class="kw">SELECT</span> <span class="fn">____</span>(salary) <span class="kw">AS</span> avg_salary\n<span class="kw">FROM</span> employees;',
              answer: 'AVG', altAnswers: ['avg'], explain: 'AVG() calculates the mean of a numeric column.' },
            { type: 'mcq', track: 'sql', q: 'What does GROUP BY do?',
              options: ['Sorts rows', 'Groups rows with the same value for aggregate functions', 'Filters groups', 'Joins tables'], answer: 1, explain: 'GROUP BY groups rows sharing a value so you can apply aggregates per group.' },
          ]},
          { id: 'sql_join', title: 'JOINs', icon: '🔗', xp: 20, time: '6 min', questions: [
            { type: 'mcq', track: 'sql', q: 'What does INNER JOIN return?',
              options: ['All rows from left table', 'All rows from both tables', 'Only rows matching in BOTH tables', 'All rows from right table'], answer: 2, explain: 'INNER JOIN returns rows where the join condition matches in both tables.' },
            { type: 'mcq', track: 'sql', q: 'What does this query do?',
              code: '<span class="kw">SELECT</span> o.id, u.name\n<span class="kw">FROM</span> orders o\n<span class="kw">LEFT JOIN</span> users u <span class="kw">ON</span> o.user_id = u.id;',
              options: ['Returns only matched orders', 'Returns all orders, NULLs for unmatched users', 'Returns all users', 'Returns only unmatched orders'], answer: 1, explain: 'LEFT JOIN returns all rows from the left (orders) table, and NULL for unmatched right table rows.' },
          ]},
        ]
      },
      {
        unit: 'Advanced', unitDesc: 'Subqueries & window functions',
        lessons: [
          { id: 'sql_subquery', title: 'Subqueries', icon: '🔄', xp: 20, time: '5 min', questions: [
            { type: 'mcq', track: 'sql', q: 'A subquery is:',
              options: ['A table alias', 'A query nested inside another query', 'A JOIN shortcut', 'A stored procedure'], answer: 1, explain: 'Subqueries (nested queries) can appear in SELECT, FROM, or WHERE clauses.' },
            { type: 'fill', track: 'sql', q: 'Complete the subquery to find employees earning above average:',
              code: '<span class="kw">SELECT</span> name <span class="kw">FROM</span> employees\n<span class="kw">WHERE</span> salary > (<span class="kw">SELECT</span> <span class="fn">____</span>(salary) <span class="kw">FROM</span> employees);',
              answer: 'AVG', altAnswers: ['avg'], explain: 'The inner query calculates the average, and the outer filters above it.' },
          ]},
          { id: 'sql_window', title: 'Window Functions', icon: '🪟', xp: 25, time: '7 min', questions: [
            { type: 'mcq', track: 'sql', q: 'What does ROW_NUMBER() OVER(PARTITION BY dept ORDER BY salary DESC) do?',
              options: ['Counts total rows', 'Numbers rows within each department by salary', 'Deletes duplicate rows', 'Groups by salary'], answer: 1, explain: 'Window functions operate over a "window" of rows. PARTITION BY creates groups, ORDER BY defines ranking order.' },
            { type: 'mcq', track: 'sql', q: 'Which window function assigns the same rank to ties?',
              options: ['ROW_NUMBER()', 'RANK()', 'NTILE()', 'LAG()'], answer: 1, explain: 'RANK() gives ties the same number but skips subsequent ranks. DENSE_RANK() does not skip.' },
          ]},
        ]
      },
    ],

    pandas: [
      {
        unit: 'DataFrames', unitDesc: 'Creating and exploring data',
        lessons: [
          { id: 'pd_basics', title: 'DataFrame Basics', icon: '📊', xp: 10, time: '3 min', questions: [
            { type: 'mcq', track: 'pandas', q: 'How do you import pandas?',
              options: ['import pandas', 'import pd', 'import pandas as pd', 'from pandas import *'], answer: 2, explain: '"import pandas as pd" is the universal convention for the alias pd.' },
            { type: 'fill', track: 'pandas', q: 'Complete the code to read a CSV file:',
              code: '<span class="kw">import</span> pandas <span class="kw">as</span> pd\ndf = pd.<span class="fn">____</span>(<span class="str">\'data.csv\'</span>)',
              answer: 'read_csv', explain: 'pd.read_csv() reads a comma-separated values file into a DataFrame.' },
            { type: 'mcq', track: 'pandas', q: 'Which method shows the first 5 rows of a DataFrame?',
              options: ['.tail()', '.head()', '.first()', '.show()'], answer: 1, explain: 'df.head() returns the first n rows (default 5). df.tail() returns the last n rows.' },
          ]},
          { id: 'pd_select', title: 'Selecting Data', icon: '✂️', xp: 10, time: '4 min', questions: [
            { type: 'mcq', track: 'pandas', q: 'What does df["age"] return?',
              options: ['A DataFrame with one row', 'A Series with the "age" column', 'The value at row "age"', 'An error'], answer: 1, explain: 'Single bracket selection returns a Series (one column). Double brackets return a DataFrame.' },
            { type: 'fill', track: 'pandas', q: 'Complete to select rows where age > 30:',
              code: 'df[df[<span class="str">\'age\'</span>] ____ <span class="num">30</span>]',
              answer: '>', explain: 'Boolean indexing: df[condition] returns rows where condition is True.' },
            { type: 'mcq', track: 'pandas', q: 'What is the difference between .loc and .iloc?',
              options: ['.loc uses labels, .iloc uses integer positions', '.loc is faster', '.iloc uses labels', 'They are identical'], answer: 0, explain: '.loc uses label-based indexing, .iloc uses integer-position based indexing.' },
          ]},
          { id: 'pd_clean', title: 'Data Cleaning', icon: '🧹', xp: 15, time: '5 min', questions: [
            { type: 'mcq', track: 'pandas', q: 'How do you drop rows with missing values?',
              options: ['df.remove_na()', 'df.dropna()', 'df.fillna()', 'df.clean()'], answer: 1, explain: 'df.dropna() removes rows containing any NaN values. Use subset= to target specific columns.' },
            { type: 'fill', track: 'pandas', q: 'Fill missing values in column "score" with 0:',
              code: 'df[<span class="str">\'score\'</span>] = df[<span class="str">\'score\'</span>].<span class="fn">____</span>(<span class="num">0</span>)',
              answer: 'fillna', explain: 'fillna() replaces NaN values with a specified value or strategy.' },
            { type: 'mcq', track: 'pandas', q: 'Which method removes duplicate rows?',
              options: ['.unique()', '.nunique()', '.drop_duplicates()', '.distinct()'], answer: 2, explain: 'df.drop_duplicates() removes duplicate rows. Use subset= to check specific columns.' },
          ]},
        ]
      },
      {
        unit: 'Transform', unitDesc: 'GroupBy, merge and reshape',
        lessons: [
          { id: 'pd_groupby', title: 'GroupBy', icon: '📦', xp: 15, time: '5 min', questions: [
            { type: 'mcq', track: 'pandas', q: 'What does groupby() return directly?',
              options: ['A DataFrame', 'A GroupBy object', 'A Series', 'A list'], answer: 1, explain: 'groupby() returns a GroupBy object. You chain an aggregate method like .mean(), .sum() to get results.' },
            { type: 'fill', track: 'pandas', q: 'Complete to get the average salary per department:',
              code: 'df.<span class="fn">groupby</span>(<span class="str">\'dept\'</span>)[<span class="str">\'salary\'</span>].<span class="fn">____</span>()',
              answer: 'mean', explain: '.mean() computes the average. Other options: .sum(), .count(), .max()' },
          ]},
          { id: 'pd_merge', title: 'Merge & Join', icon: '🤝', xp: 20, time: '6 min', questions: [
            { type: 'mcq', track: 'pandas', q: 'pd.merge(df1, df2, on="id", how="inner") is equivalent to:',
              options: ['LEFT JOIN in SQL', 'INNER JOIN in SQL', 'RIGHT JOIN in SQL', 'FULL OUTER JOIN in SQL'], answer: 1, explain: 'how="inner" keeps only matching rows - same as SQL INNER JOIN.' },
            { type: 'fill', track: 'pandas', q: 'Complete to stack df2 below df1:',
              code: 'result = pd.<span class="fn">____</span>([df1, df2], ignore_index=<span class="kw">True</span>)',
              answer: 'concat', explain: 'pd.concat() concatenates DataFrames along an axis (default: rows).' },
          ]},
        ]
      },
      {
        unit: 'Analysis', unitDesc: 'Stats and visualization prep',
        lessons: [
          { id: 'pd_stats', title: 'Descriptive Stats', icon: '📈', xp: 15, time: '4 min', questions: [
            { type: 'mcq', track: 'pandas', q: 'Which method gives count, mean, std, min, max for numeric columns?',
              options: ['.info()', '.head()', '.describe()', '.summary()'], answer: 2, explain: 'df.describe() generates descriptive statistics for numeric columns at once.' },
            { type: 'fill', track: 'pandas', q: 'Complete to count unique values in the "category" column:',
              code: 'df[<span class="str">\'category\'</span>].<span class="fn">____</span>()',
              answer: 'value_counts', explain: 'value_counts() returns counts of unique values, sorted descending.' },
          ]},
          { id: 'pd_apply', title: 'Apply & Lambda', icon: '⚡', xp: 20, time: '5 min', questions: [
            { type: 'mcq', track: 'pandas', q: 'What does df["price"].apply(lambda x: x * 1.1) do?',
              options: ['Filters prices > 1.1', 'Applies a 10% increase to each price', 'Rounds prices', 'Removes prices below 1.1'], answer: 1, explain: 'apply() runs a function on each element. lambda x: x * 1.1 multiplies each price by 1.1.' },
            { type: 'fill', track: 'pandas', q: 'Complete to create a new "tax" column as 15% of "price":',
              code: 'df[<span class="str">\'tax\'</span>] = df[<span class="str">\'price\'</span>].<span class="fn">apply</span>(<span class="kw">lambda</span> x: x * <span class="num">____</span>)',
              answer: '0.15', altAnswers: ['0.15'], explain: '15% = 0.15. Multiply each price by 0.15 to get the tax amount.' },
          ]},
        ]
      },
    ],

    python: [
      {
        unit: 'Fundamentals', unitDesc: 'Syntax and data types',
        lessons: [
          { id: 'py_vars', title: 'Variables & Types', icon: '📝', xp: 10, time: '3 min', questions: [
            { type: 'mcq', track: 'python', q: 'What is the type of: x = [1, 2, 3]?',
              options: ['tuple', 'array', 'list', 'set'], answer: 2, explain: 'Square brackets [] create a list. Parentheses () create a tuple, curly {} create a dict or set.' },
            { type: 'fill', track: 'python', q: 'Complete to check the type of variable x:',
              code: 'x = <span class="str">\'hello\'</span>\nprint(<span class="fn">____</span>(x))',
              answer: 'type', explain: 'type() returns the type of an object. type("hello") returns <class \'str\'>' },
            { type: 'mcq', track: 'python', q: 'Which is a valid Python dictionary?',
              options: ['[1: "a", 2: "b"]', '{"name": "Alice", "age": 30}', '("key", "value")', '{1, 2, 3}'], answer: 1, explain: 'Dictionaries use curly braces with key: value pairs separated by commas.' },
          ]},
          { id: 'py_loops', title: 'Loops & Comprehensions', icon: '🔁', xp: 10, time: '4 min', questions: [
            { type: 'mcq', track: 'python', q: 'What does range(3) produce?',
              options: ['[1, 2, 3]', '[0, 1, 2]', '[0, 1, 2, 3]', '3 undefined values'], answer: 1, explain: 'range(n) generates numbers 0 to n-1. range(3) -> 0, 1, 2' },
            { type: 'fill', track: 'python', q: 'Complete the list comprehension to get squares of 1-5:',
              code: 'squares = [x**<span class="num">2</span> <span class="kw">for</span> x <span class="kw">in</span> <span class="fn">____</span>(<span class="num">1</span>, <span class="num">6</span>)]',
              answer: 'range', explain: 'range(1, 6) generates 1, 2, 3, 4, 5. The list comprehension squares each.' },
            { type: 'mcq', track: 'python', q: 'Which loop is best when you need the index AND value?',
              options: ['for x in list', 'while loop', 'for i, x in enumerate(list)', 'for i in range(len(list))'], answer: 2, explain: 'enumerate() gives you both index and value: for i, val in enumerate(lst)' },
          ]},
          { id: 'py_func', title: 'Functions', icon: '⚙️', xp: 15, time: '5 min', questions: [
            { type: 'mcq', track: 'python', q: 'What is a default argument?',
              options: ['An argument with no type hint', 'An argument with a pre-set value', 'The first argument', 'A required argument'], answer: 1, explain: 'Default arguments have a value if none is provided: def greet(name="World")' },
            { type: 'fill', track: 'python', q: 'Complete the function that returns the square:',
              code: '<span class="kw">def</span> <span class="fn">square</span>(n):\n    <span class="kw">return</span> n ____ <span class="num">2</span>',
              answer: '**', explain: '** is the exponentiation operator in Python. n**2 = n²' },
            { type: 'mcq', track: 'python', q: 'What does *args allow in a function?',
              options: ['Keyword arguments only', 'A variable number of positional arguments', 'Only one argument', 'Arguments with defaults'], answer: 1, explain: '*args collects any number of positional arguments into a tuple.' },
          ]},
        ]
      },
      {
        unit: 'Data Structures', unitDesc: 'Lists, dicts, and more',
        lessons: [
          { id: 'py_dicts', title: 'Dictionaries', icon: '📖', xp: 15, time: '4 min', questions: [
            { type: 'mcq', track: 'python', q: 'How do you safely get a value that might not exist?',
              code: 'd = {<span class="str">\'name\'</span>: <span class="str">\'Alice\'</span>}',
              options: ['d["age"]', 'd.get("age")', 'd.fetch("age")', 'd["age"] or None'], answer: 1, explain: '.get(key) returns None if key not found. .get(key, default) returns a custom default.' },
            { type: 'fill', track: 'python', q: 'Complete to iterate over both keys and values:',
              code: '<span class="kw">for</span> key, val <span class="kw">in</span> d.<span class="fn">____</span>():\n    print(key, val)',
              answer: 'items', explain: '.items() returns (key, value) pairs. .keys() and .values() for separate iteration.' },
          ]},
          { id: 'py_errhandle', title: 'Error Handling', icon: '🛡️', xp: 20, time: '5 min', questions: [
            { type: 'mcq', track: 'python', q: 'Which block catches exceptions?',
              options: ['catch', 'except', 'error', 'rescue'], answer: 1, explain: 'Python uses try/except. try: contains risky code, except: handles the error.' },
            { type: 'fill', track: 'python', q: 'Complete the error handler:',
              code: '<span class="kw">try</span>:\n    result = <span class="num">10</span> / <span class="num">0</span>\n<span class="kw">____</span> ZeroDivisionError:\n    print(<span class="str">\'Cannot divide by zero\'</span>)',
              answer: 'except', explain: 'except catches the specified exception type. Use except Exception as e: to access the error message.' },
          ]},
        ]
      },
      {
        unit: 'Practical', unitDesc: 'Files, modules and OOP',
        lessons: [
          { id: 'py_files', title: 'File I/O', icon: '📁', xp: 15, time: '4 min', questions: [
            { type: 'mcq', track: 'python', q: 'What does open("data.txt", "r") do?',
              options: ['Creates a new file', 'Opens for reading', 'Opens for writing (overwrites)', 'Opens for appending'], answer: 1, explain: 'Mode "r" = read, "w" = write (overwrites), "a" = append, "rb" = read binary.' },
            { type: 'fill', track: 'python', q: 'Complete the safe file reading pattern:',
              code: '<span class="kw">with</span> <span class="fn">open</span>(<span class="str">\'file.txt\'</span>, <span class="str">\'r\'</span>) <span class="kw">as</span> ____:\n    content = f.read()',
              answer: 'f', explain: 'The "with" context manager auto-closes the file. "as f" creates a variable for the file object.' },
          ]},
          { id: 'py_oop', title: 'Classes & OOP', icon: '🏗️', xp: 25, time: '7 min', questions: [
            { type: 'mcq', track: 'python', q: 'What is __init__ in a Python class?',
              options: ['A static method', 'The constructor called when creating an instance', 'A class variable', 'A destructor'], answer: 1, explain: '__init__ is the initializer. It runs automatically when you create an instance: obj = MyClass()' },
            { type: 'fill', track: 'python', q: 'Complete to create a class method with a first parameter:',
              code: '<span class="kw">class</span> <span class="fn">Dog</span>:\n    <span class="kw">def</span> <span class="fn">bark</span>(<span class="fn">____</span>):\n        print(<span class="str">\'Woof!\'</span>)',
              answer: 'self', explain: '"self" refers to the instance. All instance methods must have self as first parameter.' },
            { type: 'mcq', track: 'python', q: 'What is inheritance?',
              options: ['Copying code between files', 'A child class getting attributes and methods from a parent class', 'A global variable', 'A type of loop'], answer: 1, explain: 'class Child(Parent) makes Child inherit all of Parent\'s methods and attributes.' },
          ]},
        ]
      },
    ],
  };

  const ACHIEVEMENTS = [
    { id: 'first_lesson', emoji: '🎯', name: 'First Step', desc: 'Complete your first lesson', check: s => totalLessons(s) >= 1 },
    { id: 'streak_3', emoji: '🔥', name: 'On Fire', desc: '3-day streak', check: s => s.streak >= 3 },
    { id: 'streak_7', emoji: '🌟', name: 'Unstoppable', desc: '7-day streak', check: s => s.streak >= 7 },
    { id: 'sql_master', emoji: '🗄️', name: 'SQL Wizard', desc: 'Complete all SQL lessons', check: s => s.lessonsCompleted.sql.length >= allLessons('sql') },
    { id: 'pandas_master', emoji: '🐼', name: 'Panda Bear', desc: 'Complete all Pandas lessons', check: s => s.lessonsCompleted.pandas.length >= allLessons('pandas') },
    { id: 'python_master', emoji: '🐍', name: 'Pythonista', desc: 'Complete all Python lessons', check: s => s.lessonsCompleted.python.length >= allLessons('python') },
    { id: 'xp_100', emoji: '💯', name: 'Century', desc: 'Earn 100 total XP', check: s => s.totalXP >= 100 },
    { id: 'xp_500', emoji: '⚡', name: 'XP Machine', desc: 'Earn 500 total XP', check: s => s.totalXP >= 500 },
    { id: 'perfect', emoji: '💎', name: 'Perfectionist', desc: 'Complete a lesson with no mistakes', check: s => s._perfect },
    { id: 'daily_5', emoji: '🏋️', name: 'Daily Grinder', desc: 'Complete 5 lessons in one day', check: s => s.dailyLessons >= 5 },
    { id: 'all_tracks', emoji: '🌈', name: 'Polyglot', desc: 'Try all 3 tracks', check: s => s.lessonsCompleted.sql.length > 0 && s.lessonsCompleted.pandas.length > 0 && s.lessonsCompleted.python.length > 0 },
    { id: 'streak_14', emoji: '👑', name: 'Legend', desc: '14-day streak', check: s => s.streak >= 14 },
  ];

  function allLessons(track) {
    return LESSONS[track].reduce((a, u) => a + u.lessons.length, 0);
  }

  function totalLessons(state) {
    return state.lessonsCompleted.sql.length + state.lessonsCompleted.pandas.length + state.lessonsCompleted.python.length;
  }

  window.AppData = {
    LESSONS,
    ACHIEVEMENTS,
    allLessons,
    totalLessons,
  };
})();
