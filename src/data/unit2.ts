import { MCQQuestion } from '../types/mcq';

export const UNIT_2_QUESTIONS: MCQQuestion[] = [
  {
    "id": "U2-Q1",
    "unit": 2,
    "question": "A problem-solving agent primarily decides what to do by:",
    "options": {
      "A": "Searching for a sequence of actions that leads to a goal",
      "B": "Performing only random actions",
      "C": "Ignoring the goal state",
      "D": "Changing the environment directly"
    },
    "correctAnswer": "A",
    "explanation": "A problem-solving agent is a goal-based agent that decides what to do by searching for a sequence of actions that leads from the current state to a goal state.",
    "verified": true
  },
  {
    "id": "U2-Q2",
    "unit": 2,
    "question": "Before searching for a solution, a problem-solving agent generally needs to:",
    "options": {
      "A": "Ignore the initial state",
      "B": "Execute every action simultaneously",
      "C": "Remove all possible actions",
      "D": "Formulate a goal and a problem"
    },
    "correctAnswer": "D",
    "explanation": "Before running a search algorithm, the agent first performs goal formulation and problem formulation (defining states, actions, transition model, and goal test).",
    "verified": true
  },
  {
    "id": "U2-Q3",
    "unit": 2,
    "question": "Which of the following is a component of a well-defined problem?",
    "options": {
      "A": "Screen resolution",
      "B": "Processor speed",
      "C": "Programming language",
      "D": "Initial state"
    },
    "correctAnswer": "D",
    "explanation": "A well-defined search problem consists of an initial state, actions, transition model, goal test, and path cost function.",
    "verified": true
  },
  {
    "id": "U2-Q4",
    "unit": 2,
    "question": "The initial state of a search problem represents:",
    "options": {
      "A": "The state from which the agent starts",
      "B": "The final solution only",
      "C": "The heuristic value of the goal",
      "D": "The cost of every possible path"
    },
    "correctAnswer": "A",
    "explanation": "The initial state is the starting configuration of the world from which the problem-solving agent begins its search.",
    "verified": true
  },
  {
    "id": "U2-Q5",
    "unit": 2,
    "question": "The actions available to an agent in a particular state are described by the:",
    "options": {
      "A": "Goal test only",
      "B": "Action function",
      "C": "Path cost only",
      "D": "Heuristic function only"
    },
    "correctAnswer": "B",
    "explanation": "Given a state s, the Actions(s) function returns the set of legal actions available to the agent in that state.",
    "verified": true
  },
  {
    "id": "U2-Q6",
    "unit": 2,
    "question": "The transition model specifies:",
    "options": {
      "A": "The state resulting from performing an action in a state",
      "B": "The computer memory required",
      "C": "Only the initial state",
      "D": "Only the goal state"
    },
    "correctAnswer": "A",
    "explanation": "The transition model Result(s, a) specifies the new state that results from performing action a in state s.",
    "verified": true
  },
  {
    "id": "U2-Q7",
    "unit": 2,
    "question": "The goal test is used to determine whether:",
    "options": {
      "A": "A given state satisfies the goal",
      "B": "The search tree is balanced",
      "C": "The agent has a sensor",
      "D": "The computer has enough memory"
    },
    "correctAnswer": "A",
    "explanation": "The goal test checks whether a given state satisfies the agent's goal condition.",
    "verified": true
  },
  {
    "id": "U2-Q8",
    "unit": 2,
    "question": "A solution to a search problem is:",
    "options": {
      "A": "Any randomly selected state",
      "B": "Only the initial state",
      "C": "A sequence of actions leading from the initial state to a goal state",
      "D": "A list of unsuccessful actions"
    },
    "correctAnswer": "C",
    "explanation": "A solution to a search problem is a sequence of actions that transforms the initial state into a goal state.",
    "verified": true
  },
  {
    "id": "U2-Q9",
    "unit": 2,
    "question": "An optimal solution is a solution that has:",
    "options": {
      "A": "The largest number of steps",
      "B": "The greatest memory requirement",
      "C": "The lowest path cost among all solutions",
      "D": "The highest heuristic value"
    },
    "correctAnswer": "C",
    "explanation": "Among all valid solutions, an optimal solution is one that has the lowest total path cost.",
    "verified": true
  },
  {
    "id": "U2-Q10",
    "unit": 2,
    "question": "In the Vacuum World, a state can describe:",
    "options": {
      "A": "The programming language used",
      "B": "Only the agent's name",
      "C": "The agent's location and the cleanliness of the squares",
      "D": "Only the processor speed"
    },
    "correctAnswer": "C",
    "explanation": "In the classic Vacuum World problem, each state is defined by the agent's location (e.g., Square A or B) and whether each square is clean or dirty.",
    "verified": true
  },
  {
    "id": "U2-Q11",
    "unit": 2,
    "question": "Which of the following is a typical action in the Vacuum World?",
    "options": {
      "A": "Print",
      "B": "Suck",
      "C": "Compile",
      "D": "Encrypt"
    },
    "correctAnswer": "B",
    "explanation": "Typical actions in the Vacuum World are Left, Right, and Suck (to clean dirt in the current square).",
    "verified": true
  },
  {
    "id": "U2-Q12",
    "unit": 2,
    "question": "The objective of the 8-Queens problem is to place eight queens on a chessboard so that:",
    "options": {
      "A": "All queens are placed in one row",
      "B": "Every queen attacks at least one queen",
      "C": "All queens are placed in one column",
      "D": "No queen attacks another queen"
    },
    "correctAnswer": "D",
    "explanation": "The 8-Queens problem asks to place 8 queens on an 8×8 chessboard such that no two queens threaten or attack each other.",
    "verified": true
  },
  {
    "id": "U2-Q13",
    "unit": 2,
    "question": "In the 8-Queens problem, two queens attack each other if they are placed on the same:",
    "options": {
      "A": "Row, column, or diagonal",
      "B": "Color only",
      "C": "Half of the board only",
      "D": "Corner only"
    },
    "correctAnswer": "A",
    "explanation": "In chess, a queen attacks any piece along the same row, column, or diagonal.",
    "verified": true
  },
  {
    "id": "U2-Q14",
    "unit": 2,
    "question": "Which of the following is a real-world search problem?",
    "options": {
      "A": "Tower of Hanoi",
      "B": "8-Queens",
      "C": "Vacuum World",
      "D": "Airline route finding"
    },
    "correctAnswer": "D",
    "explanation": "Airline route finding is a real-world search problem (finding flights between cities), whereas Tower of Hanoi, 8-Queens, and Vacuum World are toy problems.",
    "verified": true
  },
  {
    "id": "U2-Q15",
    "unit": 2,
    "question": "In an airline route-finding problem, a state can naturally represent:",
    "options": {
      "A": "A vacuum cleaner motor",
      "B": "A city or airport",
      "C": "A dirty square",
      "D": "A chess queen"
    },
    "correctAnswer": "B",
    "explanation": "In airline route finding, states represent cities or airports, and actions represent direct flights between them.",
    "verified": true
  },
  {
    "id": "U2-Q16",
    "unit": 2,
    "question": "A search tree is constructed to represent:",
    "options": {
      "A": "Possible sequences of actions from the initial state",
      "B": "Hardware components of an agent",
      "C": "Only the goal state",
      "D": "Only failed solutions"
    },
    "correctAnswer": "A",
    "explanation": "A search tree models the possible sequences of actions branching outward from the initial state.",
    "verified": true
  },
  {
    "id": "U2-Q17",
    "unit": 2,
    "question": "In a search tree, the root node normally represents:",
    "options": {
      "A": "The heuristic function",
      "B": "The initial state",
      "C": "The most expensive state",
      "D": "The last expanded node"
    },
    "correctAnswer": "B",
    "explanation": "The root node of a search tree corresponds to the initial state of the problem.",
    "verified": true
  },
  {
    "id": "U2-Q18",
    "unit": 2,
    "question": "Which measure indicates whether a search algorithm is guaranteed to find a solution when one exists?",
    "options": {
      "A": "Path length",
      "B": "Completeness",
      "C": "Branching factor",
      "D": "State representation"
    },
    "correctAnswer": "B",
    "explanation": "Completeness measures whether a search algorithm is guaranteed to find a solution whenever at least one solution exists.",
    "verified": true
  },
  {
    "id": "U2-Q19",
    "unit": 2,
    "question": "Which property indicates whether a search algorithm finds the least-cost solution?",
    "options": {
      "A": "Goal formulation",
      "B": "Branching factor",
      "C": "Completeness only",
      "D": "Optimality"
    },
    "correctAnswer": "D",
    "explanation": "Optimality measures whether the search strategy is guaranteed to find the lowest-cost (optimal) solution.",
    "verified": true
  },
  {
    "id": "U2-Q20",
    "unit": 2,
    "question": "Time complexity of a search algorithm is commonly concerned with:",
    "options": {
      "A": "The number of sensors used",
      "B": "The amount of computational work or number of nodes generated/expanded",
      "C": "The physical size of the computer",
      "D": "The color of search nodes"
    },
    "correctAnswer": "B",
    "explanation": "Time complexity in search algorithms is measured by how long it takes to find a solution, typically counted as the number of nodes generated or expanded.",
    "verified": true
  },
  {
    "id": "U2-Q21",
    "unit": 2,
    "question": "Space complexity refers to:",
    "options": {
      "A": "The geographical distance to the goal",
      "B": "The number of goal states only",
      "C": "The amount of memory required during search",
      "D": "The cost of the first action"
    },
    "correctAnswer": "C",
    "explanation": "Space complexity measures how much memory is needed to store the frontier and explored nodes during the search.",
    "verified": true
  },
  {
    "id": "U2-Q22",
    "unit": 2,
    "question": "Breadth-First Search expands:",
    "options": {
      "A": "The deepest node first",
      "B": "The node with the highest path cost first",
      "C": "The shallowest unexpanded node first",
      "D": "A random node first"
    },
    "correctAnswer": "C",
    "explanation": "Breadth-First Search (BFS) explores the search tree level by level, always expanding the shallowest unexpanded node first.",
    "verified": true
  },
  {
    "id": "U2-Q23",
    "unit": 2,
    "question": "Breadth-First Search is typically implemented using a:",
    "options": {
      "A": "Priority based only on heuristic value",
      "B": "Hash function only",
      "C": "LIFO stack",
      "D": "FIFO queue"
    },
    "correctAnswer": "D",
    "explanation": "BFS uses a First-In, First-Out (FIFO) queue so that nodes discovered earlier (shallower depth) are expanded before deeper ones.",
    "verified": true
  },
  {
    "id": "U2-Q24",
    "unit": 2,
    "question": "Depth-First Search expands:",
    "options": {
      "A": "The deepest unexpanded node first",
      "B": "The goal node before searching",
      "C": "The shallowest node first",
      "D": "The least-cost node first"
    },
    "correctAnswer": "A",
    "explanation": "Depth-First Search (DFS) always expands the deepest unexpanded node in the current frontier first.",
    "verified": true
  },
  {
    "id": "U2-Q25",
    "unit": 2,
    "question": "Depth-First Search is naturally implemented using a:",
    "options": {
      "A": "Cost table only",
      "B": "FIFO queue",
      "C": "LIFO stack",
      "D": "Sorted array by heuristic only"
    },
    "correctAnswer": "C",
    "explanation": "DFS uses a Last-In, First-Out (LIFO) stack (or recursion) so that the most recently generated node is expanded next.",
    "verified": true
  },
  {
    "id": "U2-Q26",
    "unit": 2,
    "question": "Uniform-Cost Search selects the node with:",
    "options": {
      "A": "The greatest depth",
      "B": "The lowest path cost g(n)",
      "C": "The highest path cost g(n)",
      "D": "The lowest heuristic h(n) only"
    },
    "correctAnswer": "B",
    "explanation": "Uniform-Cost Search expands the node with the lowest cumulative path cost g(n) from the initial state.",
    "verified": true
  },
  {
    "id": "U2-Q27",
    "unit": 2,
    "question": "Greedy Best-First Search selects a node primarily using:",
    "options": {
      "A": "Node depth only",
      "B": "The heuristic estimate h(n)",
      "C": "Only the path cost g(n)",
      "D": "The order in which nodes were created"
    },
    "correctAnswer": "B",
    "explanation": "Greedy Best-First Search expands the node that appears closest to the goal according to the heuristic estimate h(n) alone.",
    "verified": true
  },
  {
    "id": "U2-Q28",
    "unit": 2,
    "question": "A* search evaluates nodes using:",
    "options": {
      "A": "f(n) = h(n) only",
      "B": "f(n) = g(n) - h(n)",
      "C": "f(n) = g(n) + h(n)",
      "D": "f(n) = g(n) × h(n)"
    },
    "correctAnswer": "C",
    "explanation": "A* search combines the actual path cost from start g(n) and the heuristic estimate to the goal h(n): f(n) = g(n) + h(n).",
    "verified": true
  },
  {
    "id": "U2-Q29",
    "unit": 2,
    "question": "In A* search, g(n) represents:",
    "options": {
      "A": "The number of goal states",
      "B": "The estimated cost from n to the goal",
      "C": "The branching factor",
      "D": "The cost from the initial state to node n"
    },
    "correctAnswer": "D",
    "explanation": "In A* search, g(n) is the exact path cost incurred from the initial state to reach node n.",
    "verified": true
  },
  {
    "id": "U2-Q30",
    "unit": 2,
    "question": "A heuristic function h(n) is used to estimate:",
    "options": {
      "A": "The cost from node n to a goal",
      "B": "The number of sensors in the agent",
      "C": "The exact cost from the initial state to n",
      "D": "The computer's memory capacity"
    },
    "correctAnswer": "A",
    "explanation": "A heuristic function h(n) estimates the cheapest cost from node n to a goal state.",
    "verified": true
  }
];
