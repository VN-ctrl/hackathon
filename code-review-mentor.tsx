import React, { useState, useEffect } from 'react';
import { Send, Code, BookOpen, CheckCircle, AlertCircle, Lightbulb, TrendingUp, Settings, X, LogIn, LogOut, User, History, Library, ExternalLink } from 'lucide-react';

export default function CodeReviewMentor() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('python');
  const [loading, setLoading] = useState(false);
  const [review, setReview] = useState(null);
  const [showSettings, setShowSettings] = useState(false);
  const [theme, setTheme] = useState('purple');
  const [darkMode, setDarkMode] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  
  // Auth & User Data
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [username, setUsername] = useState('');
  const [showLogin, setShowLogin] = useState(false);
  const [loginUsername, setLoginUsername] = useState('');
  const [savedReviews, setSavedReviews] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [showResources, setShowResources] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [sidebarTab, setSidebarTab] = useState('history'); // 'history', 'resources', 'tutorials'
  const [selectedCommand, setSelectedCommand] = useState(null);
  const [selectedTutorial, setSelectedTutorial] = useState(null);

  // Load saved data
  useEffect(() => {
    const saved = localStorage.getItem('codeReviewUser');
    if (saved) {
      const userData = JSON.parse(saved);
      setIsLoggedIn(true);
      setUsername(userData.username);
      setSavedReviews(userData.reviews || []);
    }
  }, []);

  const handleLogin = () => {
    if (loginUsername.trim()) {
      const userData = {
        username: loginUsername,
        reviews: []
      };
      localStorage.setItem('codeReviewUser', JSON.stringify(userData));
      setIsLoggedIn(true);
      setUsername(loginUsername);
      setShowLogin(false);
      setLoginUsername('');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('codeReviewUser');
    setIsLoggedIn(false);
    setUsername('');
    setSavedReviews([]);
  };

  const saveReview = () => {
    if (!review || !isLoggedIn) return;
    
    const newReview = {
      id: Date.now(),
      date: new Date().toLocaleDateString(),
      language,
      code: code.substring(0, 100) + '...',
      score: review.score,
      review: review
    };
    
    const updatedReviews = [newReview, ...savedReviews];
    setSavedReviews(updatedReviews);
    
    const userData = JSON.parse(localStorage.getItem('codeReviewUser'));
    userData.reviews = updatedReviews;
    localStorage.setItem('codeReviewUser', JSON.stringify(userData));
  };

  const loadReview = (savedReview) => {
    setReview(savedReview.review);
    setLanguage(savedReview.language);
    setShowHistory(false);
  };

  const codeExamples = {
    python: `def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

print(fibonacci(10))`,
    javascript: `function fibonacci(n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10));`,
    java: `public class Fibonacci {
    public static int fibonacci(int n) {
        if (n <= 1) return n;
        return fibonacci(n - 1) + fibonacci(n - 2);
    }
    
    public static void main(String[] args) {
        System.out.println(fibonacci(10));
    }
}`,
    cpp: `#include <iostream>
using namespace std;

int fibonacci(int n) {
    if (n <= 1) return n;
    return fibonacci(n - 1) + fibonacci(n - 2);
}

int main() {
    cout << fibonacci(10) << endl;
    return 0;
}`,
    csharp: `using System;

class Program {
    static int Fibonacci(int n) {
        if (n <= 1) return n;
        return Fibonacci(n - 1) + Fibonacci(n - 2);
    }
    
    static void Main() {
        Console.WriteLine(Fibonacci(10));
    }
}`,
    go: `package main

import "fmt"

func fibonacci(n int) int {
    if n <= 1 {
        return n
    }
    return fibonacci(n-1) + fibonacci(n-2)
}

func main() {
    fmt.Println(fibonacci(10))
}`,
    rust: `fn fibonacci(n: u32) -> u32 {
    if n <= 1 {
        return n;
    }
    fibonacci(n - 1) + fibonacci(n - 2)
}

fn main() {
    println!("{}", fibonacci(10));
}`,
    ruby: `def fibonacci(n)
    return n if n <= 1
    fibonacci(n - 1) + fibonacci(n - 2)
end

puts fibonacci(10)`
  };

  const resources = {
    python: {
      'Control Flow': [
        { 
          command: 'if/elif/else',
          syntax: 'if condition:\n    # code\nelif condition:\n    # code\nelse:\n    # code',
          example: 'age = 18\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")',
          explanation: 'Executes different code blocks based on conditions'
        },
        {
          command: 'for loop',
          syntax: 'for item in iterable:\n    # code',
          example: 'for i in range(5):\n    print(i)',
          explanation: 'Iterates over a sequence (list, tuple, string, etc.)'
        },
        {
          command: 'while loop',
          syntax: 'while condition:\n    # code',
          example: 'count = 0\nwhile count < 5:\n    print(count)\n    count += 1',
          explanation: 'Repeats code while condition is true'
        }
      ],
      'Data Structures': [
        {
          command: 'list',
          syntax: 'my_list = [item1, item2, ...]',
          example: 'fruits = ["apple", "banana"]\nfruits.append("orange")\nprint(fruits[0])',
          explanation: 'Ordered, mutable collection of items'
        },
        {
          command: 'dict',
          syntax: 'my_dict = {key: value, ...}',
          example: 'person = {"name": "John", "age": 30}\nprint(person["name"])',
          explanation: 'Key-value pairs for storing data'
        },
        {
          command: 'set',
          syntax: 'my_set = {item1, item2, ...}',
          example: 'numbers = {1, 2, 3, 3}\nprint(numbers)  # {1, 2, 3}',
          explanation: 'Unordered collection of unique items'
        }
      ],
      'Functions': [
        {
          command: 'def',
          syntax: 'def function_name(params):\n    # code\n    return value',
          example: 'def greet(name):\n    return f"Hello, {name}!"\n\nprint(greet("Alice"))',
          explanation: 'Defines a reusable function'
        },
        {
          command: 'lambda',
          syntax: 'lambda arguments: expression',
          example: 'square = lambda x: x ** 2\nprint(square(5))  # 25',
          explanation: 'Creates small anonymous functions'
        }
      ],
      'String Methods': [
        {
          command: '.split()',
          syntax: 'string.split(separator)',
          example: 'text = "hello world"\nwords = text.split()\nprint(words)',
          explanation: 'Splits string into list of substrings'
        },
        {
          command: '.join()',
          syntax: 'separator.join(iterable)',
          example: 'words = ["Hello", "World"]\ntext = " ".join(words)',
          explanation: 'Joins list elements into a string'
        },
        {
          command: '.format()',
          syntax: 'string.format(values)',
          example: 'name = "Alice"\nprint("Hello, {}!".format(name))',
          explanation: 'Formats strings with placeholders'
        }
      ]
    },
    javascript: {
      'Control Flow': [
        {
          command: 'if/else',
          syntax: 'if (condition) {\n    // code\n} else {\n    // code\n}',
          example: 'let age = 18;\nif (age >= 18) {\n    console.log("Adult");\n} else {\n    console.log("Minor");\n}',
          explanation: 'Executes different code blocks based on conditions'
        },
        {
          command: 'for loop',
          syntax: 'for (init; condition; increment) {\n    // code\n}',
          example: 'for (let i = 0; i < 5; i++) {\n    console.log(i);\n}',
          explanation: 'Repeats code a specific number of times'
        },
        {
          command: 'while loop',
          syntax: 'while (condition) {\n    // code\n}',
          example: 'let count = 0;\nwhile (count < 5) {\n    console.log(count);\n    count++;\n}',
          explanation: 'Repeats code while condition is true'
        }
      ],
      'Arrays': [
        {
          command: '.map()',
          syntax: 'array.map(callback)',
          example: 'const nums = [1, 2, 3];\nconst doubled = nums.map(x => x * 2);\nconsole.log(doubled);',
          explanation: 'Creates new array by transforming each element'
        },
        {
          command: '.filter()',
          syntax: 'array.filter(callback)',
          example: 'const nums = [1, 2, 3, 4];\nconst evens = nums.filter(x => x % 2 === 0);',
          explanation: 'Creates new array with elements that pass test'
        },
        {
          command: '.reduce()',
          syntax: 'array.reduce(callback, initial)',
          example: 'const nums = [1, 2, 3, 4];\nconst sum = nums.reduce((acc, x) => acc + x, 0);',
          explanation: 'Reduces array to single value'
        }
      ],
      'Functions': [
        {
          command: 'function',
          syntax: 'function name(params) {\n    return value;\n}',
          example: 'function greet(name) {\n    return `Hello, ${name}!`;\n}\nconsole.log(greet("Alice"));',
          explanation: 'Defines a reusable function'
        },
        {
          command: 'arrow function',
          syntax: '(params) => expression',
          example: 'const square = x => x * x;\nconsole.log(square(5));',
          explanation: 'Shorter syntax for functions'
        }
      ],
      'Objects': [
        {
          command: 'object literal',
          syntax: 'const obj = {key: value}',
          example: 'const person = {name: "John", age: 30};\nconsole.log(person.name);',
          explanation: 'Creates object with properties'
        },
        {
          command: 'Object.keys()',
          syntax: 'Object.keys(object)',
          example: 'const obj = {a: 1, b: 2};\nconst keys = Object.keys(obj);\nconsole.log(keys);',
          explanation: 'Returns array of object keys'
        }
      ]
    },
    java: {
      'Control Flow': [
        {
          command: 'if/else',
          syntax: 'if (condition) {\n    // code\n} else {\n    // code\n}',
          example: 'int age = 18;\nif (age >= 18) {\n    System.out.println("Adult");\n} else {\n    System.out.println("Minor");\n}',
          explanation: 'Executes different code blocks based on conditions'
        },
        {
          command: 'for loop',
          syntax: 'for (init; condition; increment) {\n    // code\n}',
          example: 'for (int i = 0; i < 5; i++) {\n    System.out.println(i);\n}',
          explanation: 'Repeats code a specific number of times'
        },
        {
          command: 'enhanced for',
          syntax: 'for (Type item : collection) {\n    // code\n}',
          example: 'int[] nums = {1, 2, 3};\nfor (int num : nums) {\n    System.out.println(num);\n}',
          explanation: 'Iterates over collections easily'
        }
      ],
      'Collections': [
        {
          command: 'ArrayList',
          syntax: 'ArrayList<Type> list = new ArrayList<>();',
          example: 'ArrayList<String> names = new ArrayList<>();\nnames.add("Alice");\nSystem.out.println(names.get(0));',
          explanation: 'Resizable array implementation'
        },
        {
          command: 'HashMap',
          syntax: 'HashMap<K, V> map = new HashMap<>();',
          example: 'HashMap<String, Integer> ages = new HashMap<>();\nages.put("Alice", 25);\nSystem.out.println(ages.get("Alice"));',
          explanation: 'Key-value pair storage'
        }
      ],
      'Classes': [
        {
          command: 'class definition',
          syntax: 'public class ClassName {\n    // fields and methods\n}',
          example: 'public class Person {\n    String name;\n    public Person(String name) {\n        this.name = name;\n    }\n}',
          explanation: 'Defines a blueprint for objects'
        },
        {
          command: 'constructor',
          syntax: 'public ClassName(params) {\n    // initialization\n}',
          example: 'public class Dog {\n    String name;\n    public Dog(String name) {\n        this.name = name;\n    }\n}',
          explanation: 'Initializes new objects'
        }
      ]
    },
    cpp: {
      'Control Flow': [
        {
          command: 'if/else',
          syntax: 'if (condition) {\n    // code\n} else {\n    // code\n}',
          example: 'int age = 18;\nif (age >= 18) {\n    cout << "Adult";\n} else {\n    cout << "Minor";\n}',
          explanation: 'Executes different code blocks based on conditions'
        },
        {
          command: 'for loop',
          syntax: 'for (init; condition; increment) {\n    // code\n}',
          example: 'for (int i = 0; i < 5; i++) {\n    cout << i << endl;\n}',
          explanation: 'Repeats code a specific number of times'
        }
      ],
      'Containers': [
        {
          command: 'vector',
          syntax: 'vector<Type> vec;',
          example: 'vector<int> nums = {1, 2, 3};\nnums.push_back(4);\ncout << nums[0];',
          explanation: 'Dynamic array that can grow'
        },
        {
          command: 'map',
          syntax: 'map<KeyType, ValueType> m;',
          example: 'map<string, int> ages;\nages["Alice"] = 25;\ncout << ages["Alice"];',
          explanation: 'Sorted key-value pairs'
        }
      ],
      'Pointers': [
        {
          command: 'pointer declaration',
          syntax: 'Type* ptr = &variable;',
          example: 'int x = 10;\nint* ptr = &x;\ncout << *ptr;  // 10',
          explanation: 'Stores memory address of variable'
        }
      ]
    },
    csharp: {
      'Control Flow': [
        {
          command: 'if/else',
          syntax: 'if (condition) {\n    // code\n} else {\n    // code\n}',
          example: 'int age = 18;\nif (age >= 18) {\n    Console.WriteLine("Adult");\n} else {\n    Console.WriteLine("Minor");\n}',
          explanation: 'Executes different code blocks based on conditions'
        },
        {
          command: 'foreach',
          syntax: 'foreach (var item in collection) {\n    // code\n}',
          example: 'int[] nums = {1, 2, 3};\nforeach (int num in nums) {\n    Console.WriteLine(num);\n}',
          explanation: 'Iterates over collections'
        }
      ],
      'Collections': [
        {
          command: 'List<T>',
          syntax: 'List<Type> list = new List<Type>();',
          example: 'List<string> names = new List<string>();\nnames.Add("Alice");\nConsole.WriteLine(names[0]);',
          explanation: 'Dynamic array implementation'
        },
        {
          command: 'Dictionary<K,V>',
          syntax: 'Dictionary<K, V> dict = new Dictionary<K, V>();',
          example: 'Dictionary<string, int> ages = new Dictionary<string, int>();\nages["Alice"] = 25;',
          explanation: 'Key-value pair storage'
        }
      ],
      'LINQ': [
        {
          command: '.Where()',
          syntax: 'collection.Where(predicate)',
          example: 'int[] nums = {1, 2, 3, 4};\nvar evens = nums.Where(x => x % 2 == 0);',
          explanation: 'Filters collection based on condition'
        },
        {
          command: '.Select()',
          syntax: 'collection.Select(selector)',
          example: 'int[] nums = {1, 2, 3};\nvar squared = nums.Select(x => x * x);',
          explanation: 'Transforms each element'
        }
      ]
    },
    go: {
      'Control Flow': [
        {
          command: 'if/else',
          syntax: 'if condition {\n    // code\n} else {\n    // code\n}',
          example: 'age := 18\nif age >= 18 {\n    fmt.Println("Adult")\n} else {\n    fmt.Println("Minor")\n}',
          explanation: 'Executes different code blocks based on conditions'
        },
        {
          command: 'for loop',
          syntax: 'for init; condition; post {\n    // code\n}',
          example: 'for i := 0; i < 5; i++ {\n    fmt.Println(i)\n}',
          explanation: 'Only loop construct in Go'
        }
      ],
      'Data Structures': [
        {
          command: 'slice',
          syntax: 'var s []Type',
          example: 'nums := []int{1, 2, 3}\nnums = append(nums, 4)\nfmt.Println(nums[0])',
          explanation: 'Dynamic array in Go'
        },
        {
          command: 'map',
          syntax: 'var m map[KeyType]ValueType',
          example: 'ages := make(map[string]int)\nages["Alice"] = 25\nfmt.Println(ages["Alice"])',
          explanation: 'Key-value pairs'
        }
      ],
      'Functions': [
        {
          command: 'func',
          syntax: 'func name(params) returnType {\n    return value\n}',
          example: 'func add(a, b int) int {\n    return a + b\n}\nfmt.Println(add(2, 3))',
          explanation: 'Defines a function'
        },
        {
          command: 'defer',
          syntax: 'defer function()',
          example: 'func main() {\n    defer fmt.Println("World")\n    fmt.Println("Hello")\n}',
          explanation: 'Executes function after surrounding function returns'
        }
      ]
    },
    rust: {
      'Control Flow': [
        {
          command: 'if/else',
          syntax: 'if condition {\n    // code\n} else {\n    // code\n}',
          example: 'let age = 18;\nif age >= 18 {\n    println!("Adult");\n} else {\n    println!("Minor");\n}',
          explanation: 'Executes different code blocks based on conditions'
        },
        {
          command: 'match',
          syntax: 'match value {\n    pattern => result,\n}',
          example: 'let num = 3;\nmatch num {\n    1 => println!("One"),\n    2 => println!("Two"),\n    _ => println!("Other"),\n}',
          explanation: 'Pattern matching like switch but more powerful'
        }
      ],
      'Collections': [
        {
          command: 'Vec',
          syntax: 'let mut v = Vec::new();',
          example: 'let mut nums = vec![1, 2, 3];\nnums.push(4);\nprintln!("{}", nums[0]);',
          explanation: 'Growable array'
        },
        {
          command: 'HashMap',
          syntax: 'use std::collections::HashMap;',
          example: 'let mut map = HashMap::new();\nmap.insert("Alice", 25);\nprintln!("{}", map["Alice"]);',
          explanation: 'Key-value storage'
        }
      ],
      'Ownership': [
        {
          command: 'borrowing &',
          syntax: 'fn function(param: &Type)',
          example: 'fn print_len(s: &String) {\n    println!("{}", s.len());\n}\nlet text = String::from("hello");\nprint_len(&text);',
          explanation: 'References data without taking ownership'
        }
      ]
    },
    ruby: {
      'Control Flow': [
        {
          command: 'if/elsif/else',
          syntax: 'if condition\n  # code\nelsif condition\n  # code\nelse\n  # code\nend',
          example: 'age = 18\nif age >= 18\n  puts "Adult"\nelse\n  puts "Minor"\nend',
          explanation: 'Executes different code blocks based on conditions'
        },
        {
          command: '.each',
          syntax: 'collection.each do |item|\n  # code\nend',
          example: '[1, 2, 3].each do |num|\n  puts num\nend',
          explanation: 'Iterates over each element'
        }
      ],
      'Arrays': [
        {
          command: '.map',
          syntax: 'array.map { |item| transformation }',
          example: 'nums = [1, 2, 3]\nsquared = nums.map { |n| n * n }\nputs squared',
          explanation: 'Transforms each element'
        },
        {
          command: '.select',
          syntax: 'array.select { |item| condition }',
          example: 'nums = [1, 2, 3, 4]\nevens = nums.select { |n| n.even? }',
          explanation: 'Filters elements by condition'
        }
      ],
      'Hashes': [
        {
          command: 'hash',
          syntax: 'hash = {key: value}',
          example: 'person = {name: "Alice", age: 25}\nputs person[:name]',
          explanation: 'Key-value pairs'
        }
      ]
    }
  };

  const tutorials = {
    python: {
      'Getting Started': [
        { name: 'Python Intro', content: 'Python is a popular programming language created by Guido van Rossum in 1991.\n\nIt is used for:\n• Web development (server-side)\n• Software development\n• Mathematics\n• System scripting\n\nPython works on different platforms (Windows, Mac, Linux, etc.) and has a simple syntax similar to the English language.' },
        { name: 'Python Syntax', content: 'Python syntax is designed to be readable and clean.\n\nKey features:\n• Uses indentation to define code blocks\n• No semicolons needed\n• Variables are created when you assign a value\n\nExample:\nif 5 > 2:\n    print("Five is greater than two!")\n\nNote: Python uses indentation (spaces or tabs) instead of curly braces.' },
        { name: 'Python Variables', content: 'Variables are containers for storing data values.\n\nCreating Variables:\nPython has no command for declaring a variable. A variable is created when you first assign a value to it.\n\nExample:\nx = 5\ny = "John"\n\nVariables can change type:\nx = 4       # x is int\nx = "Sally" # x is now str\n\nVariable Names:\n• Must start with letter or underscore\n• Cannot start with number\n• Can only contain alphanumeric characters and underscores' },
        { name: 'Python Output', content: 'The print() function is used to output data to the screen.\n\nBasic Usage:\nprint("Hello, World!")\n\nMultiple Values:\nprint("Python", "is", "awesome")\n\nVariables:\nx = "Python"\nprint(x)\n\nFormatting:\nage = 25\nprint(f"I am {age} years old")\n\nThe print() function can output strings, numbers, and other data types.' }
      ],
      'Data Types': [
        { name: 'Python Lists', content: 'Lists are used to store multiple items in a single variable.\n\nCreating Lists:\nfruits = ["apple", "banana", "cherry"]\n\nAccessing Items:\nprint(fruits[0])  # apple\n\nList Methods:\n• append() - Add item to end\n• insert() - Add item at position\n• remove() - Remove specific item\n• pop() - Remove item by index\n• sort() - Sort the list\n• reverse() - Reverse the list\n\nExample:\nfruits.append("orange")\nfruits.sort()\nprint(fruits)' },
        { name: 'Python Dictionaries', content: 'Dictionaries store data in key:value pairs.\n\nCreating Dictionaries:\nperson = {\n    "name": "John",\n    "age": 30,\n    "city": "New York"\n}\n\nAccessing Values:\nprint(person["name"])\nprint(person.get("age"))\n\nModifying:\nperson["age"] = 31\nperson["country"] = "USA"\n\nDictionary Methods:\n• keys() - Get all keys\n• values() - Get all values\n• items() - Get all key-value pairs\n• pop() - Remove specified key' },
        { name: 'Python Strings', content: 'Strings are sequences of characters.\n\nCreating Strings:\nname = "Alice"\nmessage = \'Hello World\'\n\nMultiline Strings:\ntext = """This is\na multiline\nstring"""\n\nString Operations:\n• Concatenation: "Hello" + " " + "World"\n• Repetition: "Ha" * 3\n• Length: len("Hello")\n\nCommon Methods:\n• upper() - Convert to uppercase\n• lower() - Convert to lowercase\n• strip() - Remove whitespace\n• split() - Split into list\n• replace() - Replace substring' }
      ],
      'Control Flow': [
        { name: 'Python If...Else', content: 'Conditional statements execute different code based on conditions.\n\nIf Statement:\nif condition:\n    # code executes if true\n\nIf-Else:\nif condition:\n    # code if true\nelse:\n    # code if false\n\nElif:\nif x > 10:\n    print("Greater than 10")\nelif x > 5:\n    print("Greater than 5")\nelse:\n    print("5 or less")\n\nComparison Operators:\n== (equal), != (not equal), > (greater), < (less), >= (greater or equal), <= (less or equal)' },
        { name: 'Python For Loops', content: 'For loops iterate over a sequence.\n\nBasic Syntax:\nfor item in sequence:\n    # code\n\nIterating Lists:\nfruits = ["apple", "banana"]\nfor fruit in fruits:\n    print(fruit)\n\nRange Function:\nfor i in range(5):\n    print(i)  # 0,1,2,3,4\n\nfor i in range(2, 6):\n    print(i)  # 2,3,4,5\n\nEnumerate:\nfor index, fruit in enumerate(fruits):\n    print(f"{index}: {fruit}")' },
        { name: 'Python While Loops', content: 'While loops execute code while a condition is true.\n\nBasic Syntax:\nwhile condition:\n    # code\n\nExample:\ncount = 0\nwhile count < 5:\n    print(count)\n    count += 1\n\nBreak Statement:\nwhile True:\n    if condition:\n        break\n\nContinue Statement:\ncount = 0\nwhile count < 10:\n    count += 1\n    if count % 2 == 0:\n        continue\n    print(count)  # Odd numbers' }
      ],
      'Functions': [
        { name: 'Python Functions', content: 'Functions are reusable blocks of code.\n\nDefining Functions:\ndef function_name(parameters):\n    # code\n    return value\n\nExample:\ndef greet(name):\n    return f"Hello, {name}!"\n\nresult = greet("Alice")\n\nDefault Parameters:\ndef greet(name="World"):\n    return f"Hello, {name}!"\n\nMultiple Returns:\ndef calculate(x, y):\n    return x + y, x - y\n\nsum_val, diff_val = calculate(10, 5)\n\n*args and **kwargs allow variable number of arguments.' },
        { name: 'Python Lambda', content: 'Lambda functions are small anonymous functions.\n\nSyntax:\nlambda arguments: expression\n\nExample:\nsquare = lambda x: x ** 2\nprint(square(5))  # 25\n\nWith Built-in Functions:\nnumbers = [1, 2, 3, 4, 5]\nsquared = list(map(lambda x: x**2, numbers))\n\nevens = list(filter(lambda x: x % 2 == 0, numbers))\n\nLambda functions are best for simple operations. For complex logic, use regular functions.' }
      ],
      'Object-Oriented': [
        { name: 'Python Classes', content: 'Classes are blueprints for creating objects.\n\nDefining a Class:\nclass Person:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n    \n    def introduce(self):\n        return f"I am {self.name}, {self.age} years old"\n\nCreating Objects:\nperson1 = Person("Alice", 25)\nprint(person1.introduce())\n\nClass vs Instance Variables:\n• Class variables are shared\n• Instance variables are unique to each object' },
        { name: 'Python Inheritance', content: 'Inheritance allows a class to inherit attributes and methods from another class.\n\nBasic Syntax:\nclass Animal:\n    def __init__(self, name):\n        self.name = name\n    \n    def speak(self):\n        pass\n\nclass Dog(Animal):\n    def speak(self):\n        return f"{self.name} says Woof!"\n\ndog = Dog("Buddy")\nprint(dog.speak())\n\nSuper():\nclass Cat(Animal):\n    def __init__(self, name, color):\n        super().__init__(name)\n        self.color = color' }
      ]
    },
    javascript: {
      'Getting Started': [
        { name: 'JavaScript Intro', content: 'JavaScript is the programming language of the Web.\n\nWhat can JavaScript do?\n• Change HTML content\n• Change HTML attributes\n• Change CSS styles\n• Hide/show HTML elements\n• Validate data\n\nJavaScript can be placed in <script> tags or external .js files.' },
        { name: 'JavaScript Variables', content: 'Variables are containers for storing data.\n\nDeclaring Variables:\nlet x = 5;        // Can be reassigned\nconst y = 10;     // Cannot be reassigned\nvar z = 15;       // Old way (avoid)\n\nNaming Rules:\n• Must begin with letter, $, or _\n• Case sensitive\n• Cannot use reserved words\n\nBest Practice: Use const by default, let when you need to reassign.' },
        { name: 'JavaScript Syntax', content: 'JavaScript syntax is the set of rules for writing programs.\n\nStatements:\nlet x = 5;\nlet y = 6;\nlet z = x + y;\n\nSemicolons:\nOptional but recommended for clarity.\n\nComments:\n// Single line comment\n/* Multi-line\n   comment */\n\nCode Blocks:\nif (condition) {\n    // code block\n}' }
      ],
      'Data Types': [
        { name: 'JavaScript Arrays', content: 'Arrays store multiple values in a single variable.\n\nCreating Arrays:\nconst fruits = ["apple", "banana", "cherry"];\n\nAccessing Elements:\nconsole.log(fruits[0]);  // apple\n\nArray Methods:\n• push() - Add to end\n• pop() - Remove from end\n• shift() - Remove from start\n• unshift() - Add to start\n• splice() - Add/remove items\n• slice() - Extract portion\n\nModern Methods:\n• map() - Transform elements\n• filter() - Select elements\n• reduce() - Combine elements' },
        { name: 'JavaScript Objects', content: 'Objects store data in key:value pairs.\n\nCreating Objects:\nconst person = {\n    name: "John",\n    age: 30,\n    city: "New York"\n};\n\nAccessing Properties:\nconsole.log(person.name);\nconsole.log(person["age"]);\n\nMethods:\nconst person = {\n    name: "John",\n    greet: function() {\n        return "Hello!";\n    }\n};\n\nAdding Properties:\nperson.country = "USA";' }
      ],
      'Functions': [
        { name: 'JavaScript Functions', content: 'Functions are reusable blocks of code.\n\nFunction Declaration:\nfunction greet(name) {\n    return `Hello, ${name}!`;\n}\n\nFunction Expression:\nconst greet = function(name) {\n    return `Hello, ${name}!`;\n};\n\nArrow Functions:\nconst greet = (name) => {\n    return `Hello, ${name}!`;\n};\n\n// Short form\nconst square = x => x * x;\n\nArrow functions are more concise and have different "this" binding.' }
      ],
      'Async Programming': [
        { name: 'Promises', content: 'Promises represent asynchronous operations.\n\nCreating a Promise:\nconst promise = new Promise((resolve, reject) => {\n    if (success) {\n        resolve(value);\n    } else {\n        reject(error);\n    }\n});\n\nUsing Promises:\npromise\n    .then(result => console.log(result))\n    .catch(error => console.error(error));\n\nPromises have three states:\n• Pending\n• Fulfilled\n• Rejected' },
        { name: 'Async/Await', content: 'Async/await makes asynchronous code look synchronous.\n\nAsync Function:\nasync function fetchData() {\n    try {\n        const response = await fetch(url);\n        const data = await response.json();\n        return data;\n    } catch (error) {\n        console.error(error);\n    }\n}\n\nKey Points:\n• async functions always return a Promise\n• await pauses execution until Promise resolves\n• Use try/catch for error handling' }
      ]
    },
    java: {
      'Getting Started': [
        { name: 'Java Intro', content: 'Java is a popular programming language used for building enterprise applications.\n\nKey Features:\n• Object-oriented\n• Platform independent (Write Once, Run Anywhere)\n• Strongly typed\n• Automatic memory management\n\nUses:\n• Mobile applications (Android)\n• Web applications\n• Desktop applications\n• Enterprise software' },
        { name: 'Java Syntax', content: 'Java programs consist of classes and methods.\n\nBasic Structure:\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello World");\n    }\n}\n\nKey Rules:\n• Every application must have a main method\n• File name must match class name\n• Case sensitive\n• Statements end with semicolon\n• Code blocks use curly braces' },
        { name: 'Java Variables', content: 'Variables must be declared with a type.\n\nData Types:\nint num = 5;\ndouble price = 9.99;\nchar letter = \'A\';\nboolean isTrue = true;\nString text = "Hello";\n\nVariable Declaration:\ntype name = value;\n\nFinal Variables (Constants):\nfinal double PI = 3.14159;\n\nNaming Conventions:\n• Start with lowercase\n• Use camelCase\n• Cannot start with digit' }
      ],
      'Object-Oriented': [
        { name: 'Java Classes', content: 'Classes are blueprints for objects.\n\nDefining a Class:\npublic class Person {\n    String name;\n    int age;\n    \n    public Person(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n    \n    public void introduce() {\n        System.out.println("I am " + name);\n    }\n}\n\nCreating Objects:\nPerson person1 = new Person("Alice", 25);\nperson1.introduce();' },
        { name: 'Java Inheritance', content: 'Inheritance allows code reuse between classes.\n\nSyntax:\nclass Animal {\n    public void eat() {\n        System.out.println("Eating");\n    }\n}\n\nclass Dog extends Animal {\n    public void bark() {\n        System.out.println("Woof!");\n    }\n}\n\nUsing Inheritance:\nDog myDog = new Dog();\nmyDog.eat();  // Inherited\nmyDog.bark(); // Own method' }
      ],
      'Collections': [
        { name: 'ArrayList', content: 'ArrayList is a resizable array.\n\nImport:\nimport java.util.ArrayList;\n\nCreating:\nArrayList<String> cars = new ArrayList<>();\n\nCommon Methods:\ncars.add("Volvo");\ncars.get(0);\ncars.set(0, "BMW");\ncars.remove(0);\ncars.size();\ncars.clear();\n\nIterating:\nfor (String car : cars) {\n    System.out.println(car);\n}' },
        { name: 'HashMap', content: 'HashMap stores key-value pairs.\n\nImport:\nimport java.util.HashMap;\n\nCreating:\nHashMap<String, Integer> ages = new HashMap<>();\n\nCommon Methods:\nages.put("Alice", 25);\nages.get("Alice");\nages.remove("Alice");\nages.size();\nages.containsKey("Alice");\n\nIterating:\nfor (String key : ages.keySet()) {\n    System.out.println(key + ": " + ages.get(key));\n}' }
      ]
    },
    cpp: {
      'Getting Started': [
        { name: 'C++ Intro', content: 'C++ is a powerful general-purpose programming language.\n\nKey Features:\n• Object-oriented\n• Low-level memory manipulation\n• Fast execution\n• Rich standard library\n\nUses:\n• Game development\n• Operating systems\n• Embedded systems\n• High-performance applications' },
        { name: 'C++ Syntax', content: 'Basic C++ program structure.\n\n#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello World!";\n    return 0;\n}\n\nKey Components:\n• #include - imports libraries\n• using namespace std - avoid std:: prefix\n• main() - entry point\n• cout - output\n• return 0 - exit status' },
        { name: 'C++ Variables', content: 'Variables store data values.\n\nData Types:\nint num = 5;\ndouble price = 9.99;\nchar letter = \'A\';\nbool isTrue = true;\nstring text = "Hello";\n\nConstants:\nconst double PI = 3.14159;\n\nVariable Scope:\n• Local - inside function\n• Global - outside all functions' }
      ],
      'Pointers & References': [
        { name: 'Pointers', content: 'Pointers store memory addresses.\n\nDeclaration:\nint* ptr;\n\nUsage:\nint x = 10;\nint* ptr = &x;  // Address of x\ncout << *ptr;   // Value at address (10)\n\nPointer Arithmetic:\nptr++;  // Move to next int location\n\nNull Pointer:\nint* ptr = nullptr;' },
        { name: 'References', content: 'References are aliases for variables.\n\nDeclaration:\nint x = 10;\nint& ref = x;\n\nref = 20;  // Changes x to 20\n\nFunction Parameters:\nvoid increment(int& num) {\n    num++;\n}\n\nint value = 5;\nincrement(value);  // value is now 6\n\nReferences must be initialized and cannot be null.' }
      ],
      'STL': [
        { name: 'Vector', content: 'Vector is a dynamic array.\n\nInclude:\n#include <vector>\n\nCreating:\nvector<int> nums = {1, 2, 3};\n\nCommon Methods:\nnums.push_back(4);\nnums.pop_back();\nnums.size();\nnums.clear();\nnums[0] = 10;\n\nIterating:\nfor (int num : nums) {\n    cout << num;\n}' },
        { name: 'Map', content: 'Map stores key-value pairs in sorted order.\n\nInclude:\n#include <map>\n\nCreating:\nmap<string, int> ages;\n\nOperations:\nages["Alice"] = 25;\nages.insert({"Bob", 30});\nages.erase("Alice");\nages.size();\n\nIterating:\nfor (auto& pair : ages) {\n    cout << pair.first << ": " << pair.second;\n}' }
      ]
    },
    csharp: {
      'Getting Started': [
        { name: 'C# Intro', content: 'C# is a modern, object-oriented programming language.\n\nKey Features:\n• Type-safe\n• Garbage collection\n• Rich library support\n• Cross-platform with .NET Core\n\nUses:\n• Desktop applications\n• Web applications (ASP.NET)\n• Mobile apps (Xamarin)\n• Game development (Unity)' },
        { name: 'C# Syntax', content: 'Basic C# program structure.\n\nusing System;\n\nclass Program {\n    static void Main(string[] args) {\n        Console.WriteLine("Hello World!");\n    }\n}\n\nKey Components:\n• using - import namespaces\n• class - container for code\n• Main() - entry point\n• Console.WriteLine - output' },
        { name: 'C# Variables', content: 'Variables store data with specific types.\n\nData Types:\nint num = 5;\ndouble price = 9.99;\nchar letter = \'A\';\nbool isTrue = true;\nstring text = "Hello";\n\nvar Keyword:\nvar num = 5;  // Type inferred\n\nConstants:\nconst double PI = 3.14159;' }
      ],
      'LINQ': [
        { name: 'LINQ Basics', content: 'LINQ provides query syntax for collections.\n\nQuery Syntax:\nvar result = from item in collection\n             where condition\n             select item;\n\nMethod Syntax:\nvar result = collection\n    .Where(x => condition)\n    .Select(x => x);\n\nCommon Operations:\n• Where() - Filter\n• Select() - Transform\n• OrderBy() - Sort\n• First() - Get first item\n• Any() - Check if exists' },
        { name: 'LINQ Methods', content: 'Common LINQ extension methods.\n\nFiltering:\nvar evens = nums.Where(x => x % 2 == 0);\n\nProjection:\nvar squared = nums.Select(x => x * x);\n\nAggregation:\nvar sum = nums.Sum();\nvar avg = nums.Average();\nvar max = nums.Max();\n\nOrdering:\nvar sorted = nums.OrderBy(x => x);\nvar desc = nums.OrderByDescending(x => x);' }
      ],
      'Async Programming': [
        { name: 'Async/Await', content: 'Async programming in C#.\n\nAsync Method:\nasync Task<string> FetchDataAsync() {\n    await Task.Delay(1000);\n    return "Data";\n}\n\nCalling Async:\nstring result = await FetchDataAsync();\n\nKey Rules:\n• Async methods return Task or Task<T>\n• Use await to wait for async operations\n• Async methods should end with "Async"' }
      ]
    },
    go: {
      'Getting Started': [
        { name: 'Go Intro', content: 'Go is a statically typed, compiled language.\n\nKey Features:\n• Fast compilation\n• Built-in concurrency\n• Garbage collection\n• Simple syntax\n\nUses:\n• Web servers\n• Cloud services\n• Command-line tools\n• Microservices' },
        { name: 'Go Syntax', content: 'Basic Go program structure.\n\npackage main\n\nimport "fmt"\n\nfunc main() {\n    fmt.Println("Hello World")\n}\n\nKey Components:\n• package - every file belongs to a package\n• import - import packages\n• func - define functions\n• := - short variable declaration' },
        { name: 'Go Variables', content: 'Variables in Go can be declared multiple ways.\n\nExplicit Type:\nvar name string = "Alice"\nvar age int = 25\n\nType Inference:\nvar name = "Alice"\n\nShort Declaration:\nname := "Alice"\n\nMultiple Variables:\nvar x, y int = 1, 2\na, b := 3, 4' }
      ],
      'Concurrency': [
        { name: 'Goroutines', content: 'Goroutines are lightweight threads.\n\nCreating:\ngo functionName()\n\nExample:\nfunc say(s string) {\n    fmt.Println(s)\n}\n\nfunc main() {\n    go say("world")\n    say("hello")\n}\n\nGoroutines run concurrently with other goroutines.' },
        { name: 'Channels', content: 'Channels allow goroutines to communicate.\n\nCreating:\nch := make(chan int)\n\nSending:\nch <- 42\n\nReceiving:\nvalue := <-ch\n\nBuffered Channels:\nch := make(chan int, 2)\n\nExample:\nfunc worker(ch chan int) {\n    ch <- 42\n}\n\nch := make(chan int)\ngo worker(ch)\nresult := <-ch' }
      ],
      'Interfaces': [
        { name: 'Interfaces', content: 'Interfaces define method signatures.\n\nDefining:\ntype Shape interface {\n    Area() float64\n}\n\nImplementing:\ntype Circle struct {\n    radius float64\n}\n\nfunc (c Circle) Area() float64 {\n    return 3.14 * c.radius * c.radius\n}\n\nUsing:\nvar s Shape = Circle{radius: 5}\narea := s.Area()' }
      ]
    },
    rust: {
      'Getting Started': [
        { name: 'Rust Intro', content: 'Rust is a systems programming language focused on safety.\n\nKey Features:\n• Memory safety without garbage collection\n• Zero-cost abstractions\n• Concurrency without data races\n• Pattern matching\n\nUses:\n• System programming\n• WebAssembly\n• Embedded systems\n• High-performance applications' },
        { name: 'Rust Syntax', content: 'Basic Rust program structure.\n\nfn main() {\n    println!("Hello, world!");\n}\n\nKey Components:\n• fn - define function\n• println! - macro for printing\n• Variables are immutable by default\n• Use mut for mutable variables' },
        { name: 'Rust Variables', content: 'Variables in Rust.\n\nImmutable:\nlet x = 5;\n\nMutable:\nlet mut x = 5;\nx = 6;\n\nConstants:\nconst PI: f64 = 3.14159;\n\nType Annotations:\nlet x: i32 = 5;\nlet y: f64 = 2.5;\nlet text: &str = "Hello";' }
      ],
      'Ownership': [
        { name: 'Ownership Rules', content: 'Rust\'s ownership system ensures memory safety.\n\nThree Rules:\n1. Each value has an owner\n2. Only one owner at a time\n3. Value is dropped when owner goes out of scope\n\nExample:\nlet s1 = String::from("hello");\nlet s2 = s1;  // s1 is moved to s2\n// s1 is no longer valid\n\nTo keep s1 valid, clone:\nlet s2 = s1.clone();' },
        { name: 'Borrowing', content: 'Borrowing allows references without taking ownership.\n\nImmutable Borrow:\nfn calculate_length(s: &String) -> usize {\n    s.len()\n}\n\nlet s = String::from("hello");\nlet len = calculate_length(&s);\n// s is still valid\n\nMutable Borrow:\nfn change(s: &mut String) {\n    s.push_str(", world");\n}\n\nlet mut s = String::from("hello");\nchange(&mut s);' }
      ],
      'Error Handling': [
        { name: 'Result and Option', content: 'Rust uses Result and Option for error handling.\n\nOption:\nenum Option<T> {\n    Some(T),\n    None,\n}\n\nUsage:\nlet x: Option<i32> = Some(5);\nmatch x {\n    Some(val) => println!("{}", val),\n    None => println!("No value"),\n}\n\nResult:\nenum Result<T, E> {\n    Ok(T),\n    Err(E),\n}\n\nUsage:\nmatch result {\n    Ok(val) => println!("{}", val),\n    Err(e) => println!("Error: {}", e),\n}' }
      ]
    },
    ruby: {
      'Getting Started': [
        { name: 'Ruby Intro', content: 'Ruby is a dynamic, object-oriented language.\n\nKey Features:\n• Everything is an object\n• Flexible syntax\n• Blocks and iterators\n• Metaprogramming\n\nUses:\n• Web development (Rails)\n• Scripting\n• Automation\n• Prototyping' },
        { name: 'Ruby Syntax', content: 'Ruby has clean, readable syntax.\n\nBasic Program:\nputs "Hello, World!"\n\nNo Semicolons:\nRuby doesn\'t require semicolons\n\nNo Braces:\nUses "end" keyword instead\n\nExample:\nif x > 5\n  puts "Greater"\nend' },
        { name: 'Ruby Variables', content: 'Ruby has several variable types.\n\nLocal Variable:\nname = "Alice"\n\nInstance Variable:\n@name = "Alice"\n\nClass Variable:\n@@count = 0\n\nGlobal Variable:\n$global = "value"\n\nConstants:\nPI = 3.14159' }
      ],
      'Blocks and Iterators': [
        { name: 'Blocks', content: 'Blocks are chunks of code.\n\nDo-End Syntax:\n5.times do\n  puts "Hello"\nend\n\nBrace Syntax:\n5.times { puts "Hello" }\n\nWith Parameters:\n[1,2,3].each do |num|\n  puts num\nend\n\nYield:\ndef greet\n  puts "Before"\n  yield\n  puts "After"\nend\n\ngreet { puts "Hello" }' },
        { name: 'Iterators', content: 'Iterators traverse collections.\n\n.each:\n[1,2,3].each { |n| puts n }\n\n.map:\nsquared = [1,2,3].map { |n| n * n }\n\n.select:\nevens = [1,2,3,4].select { |n| n.even? }\n\n.reduce:\nsum = [1,2,3].reduce(0) { |sum, n| sum + n }\n\n.times:\n5.times { |i| puts i }' }
      ],
      'Object-Oriented': [
        { name: 'Ruby Classes', content: 'Everything in Ruby is an object.\n\nDefining a Class:\nclass Person\n  def initialize(name, age)\n    @name = name\n    @age = age\n  end\n  \n  def introduce\n    "I am #{@name}, #{@age} years old"\n  end\nend\n\nCreating Objects:\nperson = Person.new("Alice", 25)\nputs person.introduce' },
        { name: 'Ruby Modules', content: 'Modules are collections of methods.\n\nDefining Module:\nmodule Greetings\n  def say_hello\n    "Hello!"\n  end\nend\n\nIncluding:\nclass Person\n  include Greetings\nend\n\nperson = Person.new\nputs person.say_hello\n\nModules provide namespacing and mixins.' }
      ]
    }
  };

  const themes = {
    purple: {
      gradient: darkMode ? 'from-gray-900 to-gray-900' : 'from-purple-50 via-blue-50 to-indigo-50',
      primary: 'indigo',
      accent: 'purple'
    },
    green: {
      gradient: darkMode ? 'from-gray-900 to-gray-900' : 'from-green-50 via-emerald-50 to-teal-50',
      primary: 'emerald',
      accent: 'green'
    },
    orange: {
      gradient: darkMode ? 'from-gray-900 to-gray-900' : 'from-orange-50 via-amber-50 to-yellow-50',
      primary: 'orange',
      accent: 'amber'
    },
    pink: {
      gradient: darkMode ? 'from-gray-900 to-gray-900' : 'from-pink-50 via-rose-50 to-red-50',
      primary: 'rose',
      accent: 'pink'
    },
    blue: {
      gradient: darkMode ? 'from-gray-900 to-gray-900' : 'from-blue-50 via-cyan-50 to-sky-50',
      primary: 'blue',
      accent: 'cyan'
    }
  };

  const currentTheme = themes[theme];

  const getPrimaryColor = (shade) => {
    const colorMap = {
      indigo: { 50: 'bg-indigo-50', 100: 'bg-indigo-100', 500: 'bg-indigo-500', 600: 'bg-indigo-600', 700: 'bg-indigo-700', text: 'text-indigo-600', border: 'border-indigo-500', ring: 'ring-indigo-500' },
      emerald: { 50: 'bg-emerald-50', 100: 'bg-emerald-100', 500: 'bg-emerald-500', 600: 'bg-emerald-600', 700: 'bg-emerald-700', text: 'text-emerald-600', border: 'border-emerald-500', ring: 'ring-emerald-500' },
      orange: { 50: 'bg-orange-50', 100: 'bg-orange-100', 500: 'bg-orange-500', 600: 'bg-orange-600', 700: 'bg-orange-700', text: 'text-orange-600', border: 'border-orange-500', ring: 'ring-orange-500' },
      rose: { 50: 'bg-rose-50', 100: 'bg-rose-100', 500: 'bg-rose-500', 600: 'bg-rose-600', 700: 'bg-rose-700', text: 'text-rose-600', border: 'border-rose-500', ring: 'ring-rose-500' },
      blue: { 50: 'bg-blue-50', 100: 'bg-blue-100', 500: 'bg-blue-500', 600: 'bg-blue-600', 700: 'bg-blue-700', text: 'text-blue-600', border: 'border-blue-500', ring: 'ring-blue-500' }
    };
    return colorMap[currentTheme.primary][shade];
  };

  const analyzeCode = async () => {
    if (!code.trim()) return;
    
    setLoading(true);
    
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: `You are a kind, educational code review mentor helping students learn programming. Review this ${language} code and provide feedback in JSON format with these exact fields:

{
  "score": <number 1-10>,
  "strengths": [<array of 2-3 things done well>],
  "improvements": [<array of 2-3 specific suggestions>],
  "learningTips": [<array of 2-3 educational resources or concepts to study>],
  "encouragement": "<a kind, motivating message>"
}

Be encouraging and educational. Focus on helping them learn, not just pointing out errors.

Code to review:
\`\`\`${language}
${code}
\`\`\`

Respond ONLY with valid JSON, no markdown, no backticks, no preamble.`
          }]
        })
      });

      const data = await response.json();
      const text = data.content.find(item => item.type === "text")?.text || "";
      const cleanText = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(cleanText);
      setReview(parsed);
    } catch (err) {
      console.error("Analysis error:", err);
      setReview({
        score: 5,
        strengths: ["You wrote code and submitted it for review - that takes courage!"],
        improvements: ["Try running the code to check for syntax errors", "Add comments to explain your logic"],
        learningTips: ["Review the documentation for " + language, "Practice with small coding exercises daily"],
        encouragement: "Every expert was once a beginner. Keep coding, keep learning!"
      });
    }
    
    setLoading(false);
  };

  const getScoreColor = (score) => {
    if (score >= 8) return 'text-green-600 bg-green-50';
    if (score >= 6) return 'text-blue-600 bg-blue-50';
    if (score >= 4) return 'text-yellow-600 bg-yellow-50';
    return 'text-orange-600 bg-orange-50';
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-gray-950' : `bg-gradient-to-br ${currentTheme.gradient}`} p-4 transition-colors duration-500`}>
      <div className="max-w-6xl mx-auto">
        {/* Fixed Top Navigation */}
        {/* Sidebar Toggle Button - Top Left */}
        {isLoggedIn && (
          <button
            onClick={() => setShowSidebar(!showSidebar)}
            className={`fixed top-4 left-4 z-50 ${getPrimaryColor(600)} hover:${getPrimaryColor(700)} text-white px-4 py-3 rounded-lg shadow-lg transition-all flex items-center gap-2`}
          >
            <Library className="w-5 h-5" />
            <span className="font-medium">Menu</span>
          </button>
        )}

        {/* Top Right Navigation - Single Instance */}
        {isLoggedIn ? (
          <div className="fixed top-4 right-4 z-50 flex items-center gap-3">
            <div className={`flex items-center gap-2 px-4 py-3 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'} rounded-lg shadow-lg`}>
              <User className="w-5 h-5" />
              <span className={`${darkMode ? 'text-white' : 'text-gray-700'} font-medium`}>{username}</span>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-3 rounded-lg flex items-center gap-2 transition-colors shadow-lg"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
            <button
              onClick={() => setShowSettings(!showSettings)}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              className={`${getPrimaryColor(600)} hover:${getPrimaryColor(700)} text-white p-3 rounded-full shadow-lg transition-all hover:scale-110`}
            >
              <Settings 
                className="w-6 h-6 transition-transform duration-500" 
                style={{ transform: isHovering ? 'rotate(180deg)' : 'rotate(0deg)' }}
              />
            </button>
          </div>
        ) : (
          <div className="fixed top-4 right-4 z-50 flex items-center gap-3">
            <button
              onClick={() => setShowLogin(true)}
              className={`${getPrimaryColor(600)} hover:${getPrimaryColor(700)} text-white px-4 py-3 rounded-lg flex items-center gap-2 transition-colors shadow-lg`}
            >
              <LogIn className="w-5 h-5" />
              <span className="font-medium">Login</span>
            </button>
            <button
              onClick={() => setShowSettings(!showSettings)}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              className={`${getPrimaryColor(600)} hover:${getPrimaryColor(700)} text-white p-3 rounded-full shadow-lg transition-all hover:scale-110`}
            >
              <Settings 
                className="w-6 h-6 transition-transform duration-500" 
                style={{ transform: isHovering ? 'rotate(180deg)' : 'rotate(0deg)' }}
              />
            </button>
          </div>
        )}
        <>
          {/* Backdrop */}
          <div 
            className={`fixed inset-0 bg-black transition-opacity duration-300 z-40 ${showSidebar ? 'bg-opacity-50' : 'bg-opacity-0 pointer-events-none'}`}
            onClick={() => setShowSidebar(false)}
          />
          
          {/* Sidebar */}
          <div className={`fixed top-0 left-0 h-full w-80 ${darkMode ? 'bg-gray-800 border-r border-gray-700' : 'bg-white border-r border-gray-200'} shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${showSidebar ? 'translate-x-0' : '-translate-x-full'}`}>
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <h2 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Menu</h2>
                  <button
                    onClick={() => setShowSidebar(false)}
                    className={`${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                {/* Tab Buttons */}
                <div className="flex gap-2 mb-6">
                  <button
                    onClick={() => {setSidebarTab('history'); setSelectedCommand(null); setSelectedTutorial(null);}}
                    className={`flex-1 px-3 py-3 rounded-lg flex items-center justify-center transition-colors ${
                      sidebarTab === 'history'
                        ? `${getPrimaryColor(600)} text-white`
                        : `${darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`
                    }`}
                    title="History"
                  >
                    <History className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => {setSidebarTab('resources'); setSelectedCommand(null); setSelectedTutorial(null);}}
                    className={`flex-1 px-3 py-3 rounded-lg flex items-center justify-center transition-colors ${
                      sidebarTab === 'resources'
                        ? `${getPrimaryColor(600)} text-white`
                        : `${darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`
                    }`}
                    title="Commands"
                  >
                    <Code className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => {setSidebarTab('tutorials'); setSelectedCommand(null); setSelectedTutorial(null);}}
                    className={`flex-1 px-3 py-3 rounded-lg flex items-center justify-center transition-colors ${
                      sidebarTab === 'tutorials'
                        ? `${getPrimaryColor(600)} text-white`
                        : `${darkMode ? 'bg-gray-700 text-gray-300 hover:bg-gray-600' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`
                    }`}
                    title="Tutorials"
                  >
                    <BookOpen className="w-5 h-5" />
                  </button>
                </div>

                {/* Content */}
                <div className="overflow-y-auto overflow-x-hidden max-h-[calc(100vh-180px)] scrollbar-thin" style={{
                  scrollbarWidth: 'thin',
                  scrollbarColor: darkMode ? '#4B5563 #1F2937' : '#D1D5DB #F3F4F6'
                }}>
                  {/* History Tab */}
                  {sidebarTab === 'history' && (
                    <>
                      {savedReviews.length === 0 ? (
                        <div className={`text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'} py-12`}>
                          <History className="w-16 h-16 mx-auto mb-4 opacity-50" />
                          <p>No saved reviews yet.</p>
                          <p className="text-sm mt-2">Submit some code to get started!</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {savedReviews.map((savedReview) => (
                            <div
                              key={savedReview.id}
                              onClick={() => {
                                loadReview(savedReview);
                                setShowSidebar(false);
                              }}
                              className={`${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100'} p-4 rounded-lg cursor-pointer transition-colors`}
                            >
                              <div className="flex justify-between items-start mb-2">
                                <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{savedReview.language}</span>
                                <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{savedReview.date}</span>
                              </div>
                              <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-2 font-mono truncate`}>
                                {savedReview.code}
                              </div>
                              <div className={`inline-block px-3 py-1 rounded ${getScoreColor(savedReview.score)} text-sm font-medium`}>
                                Score: {savedReview.score}/10
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}

                  {/* Tutorials Tab */}
                  {sidebarTab === 'tutorials' && (
                    <>
                      {selectedTutorial ? (
                        <div className="space-y-4">
                          <button
                            onClick={() => setSelectedTutorial(null)}
                            className={`${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} flex items-center gap-2 font-medium transition-colors`}
                          >
                            ← Back
                          </button>
                          
                          <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-4`}>
                            <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'} mb-4`}>
                              {selectedTutorial.name}
                            </h3>
                            <div className={`${darkMode ? 'text-gray-300' : 'text-gray-700'} whitespace-pre-line leading-relaxed`}>
                              {selectedTutorial.content}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-6">
                          {tutorials[language] ? (
                            Object.entries(tutorials[language]).map(([category, lessons]) => (
                              <div key={category}>
                                <h3 className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-gray-500' : 'text-gray-500'} mb-3`}>
                                  {category}
                                </h3>
                                <div className="space-y-2">
                                  {lessons.map((lesson, i) => (
                                    <button
                                      key={i}
                                      onClick={() => setSelectedTutorial(lesson)}
                                      className={`w-full text-left ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-white hover:bg-gray-50'} p-4 rounded-lg transition-all border ${darkMode ? 'border-gray-600' : 'border-gray-200'} hover:shadow-md group`}
                                    >
                                      <div className="flex justify-between items-center">
                                        <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-800'} group-hover:${getPrimaryColor('text')} transition-colors`}>
                                          {lesson.name}
                                        </span>
                                        <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>→</span>
                                      </div>
                                    </button>
                                  ))}
                                </div>
                              </div>
                            ))
                          ) : (
                            <div className={`text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'} py-12`}>
                              <BookOpen className="w-16 h-16 mx-auto mb-4 opacity-50" />
                              <p>Tutorials for {language} coming soon!</p>
                            </div>
                          )}
                        </div>
                      )}
                    </>
                  )}

                  {/* Resources Tab */}
                  {sidebarTab === 'resources' && (
                    <>
                      {selectedCommand ? (
                        <div className="space-y-4">
                          <button
                            onClick={() => setSelectedCommand(null)}
                            className={`${darkMode ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'} flex items-center gap-2 font-medium transition-colors`}
                          >
                            ← Back
                          </button>
                          
                          <div className={`${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg p-4`}>
                            <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'} mb-2`}>
                              {selectedCommand.command}
                            </h3>
                            <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                              {selectedCommand.explanation}
                            </p>
                          </div>
                          
                          <div>
                            <p className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-gray-500' : 'text-gray-500'} mb-2`}>Syntax</p>
                            <div className={`${darkMode ? 'bg-gray-900' : 'bg-white'} rounded-lg p-4 border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                              <pre className={`font-mono text-sm ${darkMode ? 'text-gray-300' : 'text-gray-800'} overflow-x-auto`}>
                                {selectedCommand.syntax}
                              </pre>
                            </div>
                          </div>
                          
                          <div>
                            <p className={`text-xs font-semibold uppercase tracking-wider ${darkMode ? 'text-gray-500' : 'text-gray-500'} mb-2`}>Example</p>
                            <div className={`${darkMode ? 'bg-gray-900' : 'bg-white'} rounded-lg p-4 border ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                              <pre className={`font-mono text-sm ${darkMode ? 'text-gray-300' : 'text-gray-800'} overflow-x-auto`}>
                                {selectedCommand.example}
                              </pre>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="space-y-6">
                          {Object.entries(resources[language]).map(([category, commands]) => (
                            <div key={category}>
                              <h3 className={`text-sm font-bold uppercase tracking-wider ${darkMode ? 'text-gray-500' : 'text-gray-500'} mb-3`}>
                                {category}
                              </h3>
                              <div className="space-y-2">
                                {commands.map((cmd, i) => (
                                  <button
                                    key={i}
                                    onClick={() => setSelectedCommand(cmd)}
                                    className={`w-full text-left ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-white hover:bg-gray-50'} p-4 rounded-lg transition-all border ${darkMode ? 'border-gray-600' : 'border-gray-200'} hover:shadow-md group`}
                                  >
                                    <div className="flex justify-between items-center">
                                      <span className={`font-mono font-semibold ${darkMode ? 'text-white' : 'text-gray-800'} group-hover:${getPrimaryColor('text')} transition-colors`}>
                                        {cmd.command}
                                      </span>
                                      <span className={`text-xs ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>→</span>
                                    </div>
                                  </button>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </>
        )}

        {/* Top Navigation */}
        <div className="flex justify-between items-center mb-4 pt-2">
          <div className="flex gap-2">
            {/* Empty space for balance */}
          </div>
          
          <div className="flex items-center gap-3">
            {isLoggedIn ? (
              <>
                <div className={`flex items-center gap-2 px-4 py-2 ${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'} rounded-lg`}>
                  <User className="w-5 h-5" />
                  <span className={`${darkMode ? 'text-white' : 'text-gray-700'} font-medium`}>{username}</span>
                </div>
                <button
                  onClick={handleLogout}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
                >
                  <LogOut className="w-5 h-5" />
                  <span className="font-medium">Logout</span>
                </button>
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className={`${getPrimaryColor(600)} hover:${getPrimaryColor(700)} text-white p-3 rounded-full shadow-lg transition-all hover:scale-110`}
                >
                  <Settings 
                    className="w-6 h-6 transition-transform duration-500" 
                    style={{ transform: isHovering ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  />
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => setShowLogin(true)}
                  className={`${getPrimaryColor(600)} hover:${getPrimaryColor(700)} text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors`}
                >
                  <LogIn className="w-5 h-5" />
                  <span className="font-medium">Login</span>
                </button>
                <button
                  onClick={() => setShowSettings(!showSettings)}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className={`${getPrimaryColor(600)} hover:${getPrimaryColor(700)} text-white p-3 rounded-full shadow-lg transition-all hover:scale-110`}
                >
                  <Settings 
                    className="w-6 h-6 transition-transform duration-500" 
                    style={{ transform: isHovering ? 'rotate(180deg)' : 'rotate(0deg)' }}
                  />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Login Modal */}
        {showLogin && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-2xl max-w-md w-full p-6 relative transition-colors duration-300`}>
              <button
                onClick={() => setShowLogin(false)}
                className={`absolute top-4 right-4 ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <X className="w-6 h-6" />
              </button>
              
              <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'} mb-6 flex items-center gap-2`}>
                <LogIn className="w-6 h-6" />
                Welcome Back
              </h2>

              <div className="space-y-4">
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                    Username
                  </label>
                  <input
                    type="text"
                    value={loginUsername}
                    onChange={(e) => setLoginUsername(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                    placeholder="Enter your username"
                    className={`w-full px-4 py-2 border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'} rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent`}
                  />
                </div>

                <button
                  onClick={handleLogin}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-lg font-medium transition-colors"
                >
                  Login
                </button>

                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'} text-center`}>
                  Login to save your code reviews and access learning resources
                </p>
              </div>
            </div>
          </div>
        )}

        {/* History Modal */}
        {showHistory && false && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-2xl max-w-2xl w-full p-6 relative transition-colors duration-300 max-h-[80vh] overflow-y-auto`}>
              <button
                onClick={() => setShowHistory(false)}
                className={`absolute top-4 right-4 ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <X className="w-6 h-6" />
              </button>
              
              <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'} mb-6 flex items-center gap-2`}>
                <History className="w-6 h-6" />
                Review History
              </h2>

              {savedReviews.length === 0 ? (
                <p className={`text-center ${darkMode ? 'text-gray-400' : 'text-gray-600'} py-8`}>
                  No saved reviews yet. Submit some code to get started!
                </p>
              ) : (
                <div className="space-y-4">
                  {savedReviews.map((savedReview) => (
                    <div
                      key={savedReview.id}
                      onClick={() => loadReview(savedReview)}
                      className={`${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100'} p-4 rounded-lg cursor-pointer transition-colors`}
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{savedReview.language}</span>
                        <span className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>{savedReview.date}</span>
                      </div>
                      <div className={`text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'} mb-2 font-mono`}>
                        {savedReview.code}
                      </div>
                      <div className={`inline-block px-3 py-1 rounded ${getScoreColor(savedReview.score)} text-sm font-medium`}>
                        Score: {savedReview.score}/10
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Resources Modal */}
        {showResources && false && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-2xl max-w-2xl w-full p-6 relative transition-colors duration-300 max-h-[80vh] overflow-y-auto`}>
              <button
                onClick={() => setShowResources(false)}
                className={`absolute top-4 right-4 ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <X className="w-6 h-6" />
              </button>
              
              <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'} mb-6 flex items-center gap-2`}>
                <Library className="w-6 h-6" />
                Learning Resources for {language.charAt(0).toUpperCase() + language.slice(1)}
              </h2>

              <div className="space-y-3">
                {resources[language].map((resource, i) => (
                  <a
                    key={i}
                    href={resource.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100'} p-4 rounded-lg transition-colors`}
                  >
                    <div className="flex justify-between items-center">
                      <span className={`font-medium ${darkMode ? 'text-white' : 'text-gray-800'}`}>{resource.name}</span>
                      <ExternalLink className="w-5 h-5 text-indigo-600" />
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Settings Modal */}
        {showSettings && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-2xl shadow-2xl max-w-md w-full p-6 relative transition-colors duration-300`}>
              <button
                onClick={() => setShowSettings(false)}
                className={`absolute top-4 right-4 ${darkMode ? 'text-gray-400 hover:text-gray-200' : 'text-gray-400 hover:text-gray-600'}`}
              >
                <X className="w-6 h-6" />
              </button>
              
              <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'} mb-6 flex items-center gap-2`}>
                <Settings className="w-6 h-6" />
                Settings
              </h2>

              <div className="space-y-6">
                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-3`}>
                    Appearance
                  </label>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition-all ${
                      darkMode 
                        ? 'bg-gray-700 border-indigo-500 text-white' 
                        : 'bg-gray-50 border-gray-200 text-gray-800 hover:border-gray-300'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      {darkMode ? (
                        <>
                          <span className="text-2xl">🌙</span>
                          <span className="font-medium">Dark Mode</span>
                        </>
                      ) : (
                        <>
                          <span className="text-2xl">☀️</span>
                          <span className="font-medium">Light Mode</span>
                        </>
                      )}
                    </span>
                    <div className={`w-12 h-6 rounded-full transition-colors ${darkMode ? 'bg-indigo-600' : 'bg-gray-300'} relative`}>
                      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${darkMode ? 'translate-x-7' : 'translate-x-1'}`} />
                    </div>
                  </button>
                </div>

                <div>
                  <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-3`}>
                    Color Theme
                  </label>
                  <div className="grid grid-cols-5 gap-3">
                    {Object.keys(themes).map((themeName) => (
                      <button
                        key={themeName}
                        onClick={() => setTheme(themeName)}
                        className={`h-12 rounded-lg transition-all ${
                          theme === themeName ? 'ring-4 ring-gray-400 scale-110' : 'hover:scale-105'
                        }`}
                        style={{
                          background: themeName === 'purple' ? 'linear-gradient(135deg, #c084fc, #818cf8)' :
                                     themeName === 'green' ? 'linear-gradient(135deg, #34d399, #14b8a6)' :
                                     themeName === 'orange' ? 'linear-gradient(135deg, #fb923c, #fbbf24)' :
                                     themeName === 'pink' ? 'linear-gradient(135deg, #f43f5e, #fb7185)' :
                                     'linear-gradient(135deg, #3b82f6, #06b6d4)'
                        }}
                        title={themeName.charAt(0).toUpperCase() + themeName.slice(1)}
                      />
                    ))}
                  </div>
                </div>

                <div className={`pt-4 border-t ${darkMode ? 'border-gray-700' : 'border-gray-200'}`}>
                  <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                    Customize your coding environment with dark mode and your favorite color theme!
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Header */}
        <div className="text-center mb-8 pt-20">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Code className={`w-10 h-10 ${getPrimaryColor('text')}`} />
            <h1 className={`text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Code Review Mentor</h1>
          </div>
          <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} text-lg`}>Get kind, educational feedback to help you grow as a developer</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex items-center justify-center gap-3 mb-3">
            <Code className={`w-10 h-10 ${getPrimaryColor('text')}`} />
            <h1 className={`text-4xl font-bold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Code Review Mentor</h1>
          </div>
          <p className={`${darkMode ? 'text-gray-300' : 'text-gray-600'} text-lg`}>Get kind, educational feedback to help you grow as a developer</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className={`${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white'} rounded-xl shadow-lg p-6 transition-colors duration-300`}>
            <h2 className={`text-xl font-semibold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              <BookOpen className={`w-5 h-5 ${getPrimaryColor('text')}`} />
              Your Code
            </h2>
            
            <div className="mb-4">
              <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                Programming Language
              </label>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className={`w-full px-4 py-2 border ${darkMode ? 'bg-gray-700 border-gray-600 text-white' : 'border-gray-300'} rounded-lg focus:ring-2 focus:${getPrimaryColor('ring')} focus:border-transparent`}
              >
                <option value="python">Python</option>
                <option value="javascript">JavaScript</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
                <option value="csharp">C#</option>
                <option value="go">Go</option>
                <option value="rust">Rust</option>
                <option value="ruby">Ruby</option>
              </select>
            </div>

            <div className="mb-4">
              <label className={`block text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
                Paste your code here
              </label>
              <textarea
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={codeExamples[language]}
                className={`w-full h-80 px-4 py-3 border ${darkMode ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400' : 'border-gray-300'} rounded-lg font-mono text-sm focus:ring-2 focus:${getPrimaryColor('ring')} focus:border-transparent resize-none`}
              />
            </div>

            <button
              onClick={analyzeCode}
              disabled={loading || !code.trim()}
              className={`w-full ${!code.trim() || loading ? 'bg-gray-400 cursor-not-allowed' : `${getPrimaryColor(600)} hover:${getPrimaryColor(700)}`} text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2`}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  Get Review
                </>
              )}
            </button>
          </div>

          {/* Results Section */}
          <div className={`${darkMode ? 'bg-gray-800 border border-gray-700' : 'bg-white'} rounded-xl shadow-lg p-6 transition-colors duration-300`}>
            <h2 className={`text-xl font-semibold mb-4 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              <TrendingUp className={`w-5 h-5 ${getPrimaryColor('text')}`} />
              Mentor Feedback
            </h2>

            {!review ? (
              <div className={`flex flex-col items-center justify-center h-96 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                <Code className="w-16 h-16 mb-4" />
                <p className="text-center">Submit your code to receive personalized feedback from your AI mentor</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div className={`${getScoreColor(review.score)} rounded-lg p-4 text-center`}>
                  <div className="text-4xl font-bold mb-1">{review.score}/10</div>
                  <div className="text-sm font-medium">Code Quality Score</div>
                </div>

                <div>
                  <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'} mb-3 flex items-center gap-2`}>
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    What You Did Well
                  </h3>
                  <ul className="space-y-2">
                    {review.strengths.map((strength, i) => (
                      <li key={i} className={`flex items-start gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        <span className="text-green-600 mt-1">✓</span>
                        <span>{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'} mb-3 flex items-center gap-2`}>
                    <AlertCircle className="w-5 h-5 text-blue-600" />
                    Areas to Improve
                  </h3>
                  <ul className="space-y-2">
                    {review.improvements.map((improvement, i) => (
                      <li key={i} className={`flex items-start gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        <span className="text-blue-600 mt-1">→</span>
                        <span>{improvement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className={`font-semibold ${darkMode ? 'text-white' : 'text-gray-800'} mb-3 flex items-center gap-2`}>
                    <Lightbulb className="w-5 h-5 text-yellow-600" />
                    Learning Resources
                  </h3>
                  <ul className="space-y-2">
                    {review.learningTips.map((tip, i) => (
                      <li key={i} className={`flex items-start gap-2 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                        <span className="text-yellow-600 mt-1">💡</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={`bg-gradient-to-r ${currentTheme.gradient} rounded-lg p-4 border ${getPrimaryColor('border')} border-opacity-20`}>
                  <p className={`${darkMode ? 'text-gray-200' : 'text-gray-700'} italic`}>"{review.encouragement}"</p>
                </div>

                {isLoggedIn && (
                  <button
                    onClick={saveReview}
                    className={`w-full ${getPrimaryColor(600)} hover:${getPrimaryColor(700)} text-white py-2 rounded-lg font-medium transition-colors`}
                  >
                    Save Review
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        <div className={`mt-8 text-center text-sm ${darkMode ? 'bg-gray-800 text-gray-400 border border-gray-700' : 'bg-white text-gray-600'} rounded-lg p-4 shadow transition-colors duration-300`}>
          <p>💜 Built for CodeSpring Hackathon | Powered by Claude AI</p>
        </div>
      </div>
    </div>
  );
}