import { MCQQuestion } from '../types/mcq';

export const UNIT_1_QUESTIONS: MCQQuestion[] = [
  {
    "id": "U1-Q1",
    "unit": 1,
    "question": "Which statement best describes Artificial Intelligence (AI)?",
    "options": {
      "A": "The study of systems that can perform tasks requiring intelligent behavior",
      "B": "The study of only computer hardware design",
      "C": "The process of storing data without processing it",
      "D": "The study of only mathematical calculations"
    },
    "correctAnswer": "A",
    "explanation": "Artificial Intelligence is the branch of computer science focused on building systems capable of performing tasks that normally require human-like intelligence, such as reasoning, perception, and learning.",
    "verified": true
  },
  {
    "id": "U1-Q2",
    "unit": 1,
    "question": "Which approach to AI is mainly concerned with whether a machine behaves like a human?",
    "options": {
      "A": "Thinking rationally",
      "B": "Acting humanly",
      "C": "Thinking humanly",
      "D": "Acting randomly"
    },
    "correctAnswer": "B",
    "explanation": "The 'acting humanly' approach (exemplified by the Turing Test) evaluates whether a machine's observable behavior is indistinguishable from a human's.",
    "verified": true
  },
  {
    "id": "U1-Q3",
    "unit": 1,
    "question": "The Turing Test was proposed by:",
    "options": {
      "A": "John McCarthy",
      "B": "Marvin Minsky",
      "C": "Alan Turing",
      "D": "Claude Shannon"
    },
    "correctAnswer": "C",
    "explanation": "Alan Turing proposed the Turing Test (originally called the Imitation Game) in his 1950 paper 'Computing Machinery and Intelligence'.",
    "verified": true
  },
  {
    "id": "U1-Q4",
    "unit": 1,
    "question": "In the standard Turing Test, a machine is considered intelligent if it can:",
    "options": {
      "A": "Perform arithmetic faster than a human",
      "B": "Store more information than a human",
      "C": "Communicate in a way that cannot be reliably distinguished from a human",
      "D": "Build its own hardware"
    },
    "correctAnswer": "C",
    "explanation": "In the Turing Test, a human interrogator converses via text with both a human and a machine; the machine passes if the interrogator cannot reliably tell which is which.",
    "verified": true
  },
  {
    "id": "U1-Q5",
    "unit": 1,
    "question": "Which capability is required for a machine to communicate successfully in the Turing Test?",
    "options": {
      "A": "Natural language processing",
      "B": "Mechanical engineering",
      "C": "File compression",
      "D": "Circuit fabrication"
    },
    "correctAnswer": "A",
    "explanation": "Because the standard Turing Test is conducted via text conversation, the machine needs Natural Language Processing (NLP) to understand and generate human language.",
    "verified": true
  },
  {
    "id": "U1-Q6",
    "unit": 1,
    "question": "The 'thinking humanly' approach to AI is also known as the:",
    "options": {
      "A": "Rational agent approach",
      "B": "Cognitive modelling approach",
      "C": "Laws of thought approach",
      "D": "Search-only approach"
    },
    "correctAnswer": "B",
    "explanation": "The 'thinking humanly' approach is known as cognitive modelling because it tries to model the actual internal thought processes of the human mind.",
    "verified": true
  },
  {
    "id": "U1-Q7",
    "unit": 1,
    "question": "Cognitive modelling attempts to understand:",
    "options": {
      "A": "How humans think and reason",
      "B": "How processors are manufactured",
      "C": "How networks route packets",
      "D": "How files are encrypted"
    },
    "correctAnswer": "A",
    "explanation": "Cognitive modelling aims to understand and replicate how humans think, reason, and solve problems mentally.",
    "verified": true
  },
  {
    "id": "U1-Q8",
    "unit": 1,
    "question": "Which field contributes significantly to the study of how humans think?",
    "options": {
      "A": "Cognitive science",
      "B": "Civil engineering",
      "C": "Accounting",
      "D": "Database administration"
    },
    "correctAnswer": "A",
    "explanation": "Cognitive science combines psychology, neuroscience, linguistics, and computer science to study how human cognition and thinking work.",
    "verified": true
  },
  {
    "id": "U1-Q9",
    "unit": 1,
    "question": "The 'thinking rationally' approach is associated with:",
    "options": {
      "A": "Laws of thought",
      "B": "Human imitation only",
      "C": "Random decision making",
      "D": "Hardware acceleration"
    },
    "correctAnswer": "A",
    "explanation": "The 'thinking rationally' approach is rooted in the 'laws of thought' tradition, which uses formal logic to govern correct reasoning.",
    "verified": true
  },
  {
    "id": "U1-Q10",
    "unit": 1,
    "question": "The laws-of-thought approach mainly uses:",
    "options": {
      "A": "Logical reasoning",
      "B": "Physical movement",
      "C": "Image compression",
      "D": "Network cabling"
    },
    "correctAnswer": "A",
    "explanation": "The laws-of-thought approach relies on formal logical reasoning (such as syllogisms and predicate logic) to derive valid conclusions from premises.",
    "verified": true
  },
  {
    "id": "U1-Q11",
    "unit": 1,
    "question": "A major limitation of relying only on formal logical reasoning is that:",
    "options": {
      "A": "Real-world problems may involve uncertainty and incomplete information",
      "B": "Logic cannot represent any knowledge",
      "C": "Computers cannot perform logical operations",
      "D": "Logical reasoning always gives random answers"
    },
    "correctAnswer": "A",
    "explanation": "Real-world problems often involve incomplete, uncertain, or noisy information, making purely formal deductive logic insufficient on its own.",
    "verified": true
  },
  {
    "id": "U1-Q12",
    "unit": 1,
    "question": "The rational agent approach focuses on:",
    "options": {
      "A": "Acting to achieve the best expected outcome",
      "B": "Copying every human action",
      "C": "Thinking exactly like every human",
      "D": "Avoiding all interaction with the environment"
    },
    "correctAnswer": "A",
    "explanation": "The rational agent approach defines intelligence as acting to achieve the best expected outcome given the agent's knowledge and goals.",
    "verified": true
  },
  {
    "id": "U1-Q13",
    "unit": 1,
    "question": "An agent is best described as something that:",
    "options": {
      "A": "Perceives its environment through sensors and acts through actuators",
      "B": "Stores data but never acts",
      "C": "Works without receiving any input",
      "D": "Only performs numerical calculations"
    },
    "correctAnswer": "A",
    "explanation": "By definition in AI, an agent is any entity that perceives its environment through sensors and acts upon that environment through actuators.",
    "verified": true
  },
  {
    "id": "U1-Q14",
    "unit": 1,
    "question": "Which of the following is an example of a sensor for a robot?",
    "options": {
      "A": "Camera",
      "B": "Wheel",
      "C": "Robotic arm",
      "D": "Motor"
    },
    "correctAnswer": "A",
    "explanation": "A camera captures visual input from the environment, making it a sensor; wheels, arms, and motors are actuators that produce physical action.",
    "verified": true
  },
  {
    "id": "U1-Q15",
    "unit": 1,
    "question": "Which of the following is an example of an actuator?",
    "options": {
      "A": "Microphone",
      "B": "Camera",
      "C": "Motor",
      "D": "Temperature sensor"
    },
    "correctAnswer": "C",
    "explanation": "A motor produces physical movement or action in the environment, making it an actuator, whereas microphones, cameras, and temperature sensors gather input.",
    "verified": true
  },
  {
    "id": "U1-Q16",
    "unit": 1,
    "question": "A percept is:",
    "options": {
      "A": "An agent's perceptual input at a particular instant",
      "B": "The complete program stored in an agent",
      "C": "The physical body of an agent",
      "D": "A list of all possible environments"
    },
    "correctAnswer": "A",
    "explanation": "A percept is the agent's sensory input at a single given instant in time.",
    "verified": true
  },
  {
    "id": "U1-Q17",
    "unit": 1,
    "question": "A percept sequence refers to:",
    "options": {
      "A": "The complete history of everything the agent has perceived",
      "B": "A single action performed by the agent",
      "C": "A list of actuators only",
      "D": "The source code of the operating system"
    },
    "correctAnswer": "A",
    "explanation": "A percept sequence is the complete history of all percepts an agent has ever received up to the current moment.",
    "verified": true
  },
  {
    "id": "U1-Q18",
    "unit": 1,
    "question": "A rational agent should select an action that:",
    "options": {
      "A": "Maximizes its expected performance based on available information",
      "B": "Is always identical to a human action",
      "C": "Is always the fastest action",
      "D": "Ignores previous percepts"
    },
    "correctAnswer": "A",
    "explanation": "A rational agent chooses the action expected to maximize its performance measure, given its percept sequence and built-in knowledge.",
    "verified": true
  },
  {
    "id": "U1-Q19",
    "unit": 1,
    "question": "Which of the following is NOT normally a factor in determining rationality?",
    "options": {
      "A": "Performance measure",
      "B": "Prior knowledge of the environment",
      "C": "Available actions",
      "D": "Color of the computer cabinet"
    },
    "correctAnswer": "D",
    "explanation": "Rationality depends on the performance measure, prior knowledge, available actions, and percept sequence—not on superficial hardware appearance like cabinet color.",
    "verified": true
  },
  {
    "id": "U1-Q20",
    "unit": 1,
    "question": "A performance measure is used to:",
    "options": {
      "A": "Evaluate how successfully an agent is behaving",
      "B": "Measure the physical size of the agent",
      "C": "Count the number of program lines",
      "D": "Determine the brand of the processor"
    },
    "correctAnswer": "A",
    "explanation": "A performance measure defines an objective criterion for evaluating how successful an agent's sequence of actions is in the environment.",
    "verified": true
  },
  {
    "id": "U1-Q21",
    "unit": 1,
    "question": "An agent is autonomous when its behavior is influenced significantly by:",
    "options": {
      "A": "Its own experience and percepts",
      "B": "Only the designer's initial knowledge",
      "C": "Random actions only",
      "D": "Hardware color"
    },
    "correctAnswer": "A",
    "explanation": "An agent is autonomous to the extent that it relies on its own learned experience and percepts rather than solely on the designer's hard-coded knowledge.",
    "verified": true
  },
  {
    "id": "U1-Q22",
    "unit": 1,
    "question": "Which environment is one in which the agent's sensors provide access to the complete state relevant to action selection?",
    "options": {
      "A": "Fully observable",
      "B": "Partially observable",
      "C": "Dynamic",
      "D": "Multiagent"
    },
    "correctAnswer": "A",
    "explanation": "An environment is fully observable if the agent's sensors give it access to the complete state of the environment relevant to choosing an action.",
    "verified": true
  },
  {
    "id": "U1-Q23",
    "unit": 1,
    "question": "An environment is deterministic when:",
    "options": {
      "A": "The next state is completely determined by the current state and the agent's action",
      "B": "Outcomes are always unknown",
      "C": "Multiple agents must compete",
      "D": "The environment changes continuously while the agent deliberates"
    },
    "correctAnswer": "A",
    "explanation": "In a deterministic environment, the next state is completely determined by the current state and the action executed by the agent (no randomness).",
    "verified": true
  },
  {
    "id": "U1-Q24",
    "unit": 1,
    "question": "In an episodic task environment:",
    "options": {
      "A": "Each episode can be treated independently of previous episodes",
      "B": "Every action necessarily affects all future decisions",
      "C": "The environment must contain several agents",
      "D": "The agent can never receive sensor information"
    },
    "correctAnswer": "A",
    "explanation": "In an episodic environment, the agent's experience is divided into atomic episodes where the choice of action in one episode does not depend on previous episodes.",
    "verified": true
  },
  {
    "id": "U1-Q25",
    "unit": 1,
    "question": "Which type of environment can change while an agent is deciding what to do?",
    "options": {
      "A": "Static",
      "B": "Dynamic",
      "C": "Episodic",
      "D": "Discrete only"
    },
    "correctAnswer": "B",
    "explanation": "A dynamic environment can change on its own while the agent is deliberating, whereas a static environment remains unchanged while the agent thinks.",
    "verified": true
  },
  {
    "id": "U1-Q26",
    "unit": 1,
    "question": "A task environment containing more than one interacting agent is called:",
    "options": {
      "A": "Single-agent",
      "B": "Multiagent",
      "C": "Fully observable",
      "D": "Deterministic"
    },
    "correctAnswer": "B",
    "explanation": "A multiagent environment contains two or more interacting agents (which may be cooperative or competitive).",
    "verified": true
  },
  {
    "id": "U1-Q27",
    "unit": 1,
    "question": "The relationship between an agent program and an agent architecture is commonly expressed as:",
    "options": {
      "A": "Agent = Architecture + Program",
      "B": "Agent = Sensor + Data only",
      "C": "Agent = Program - Architecture",
      "D": "Agent = Environment + Performance only"
    },
    "correctAnswer": "A",
    "explanation": "An agent consists of its physical computing device (architecture) together with the software that implements the agent function (program): Agent = Architecture + Program.",
    "verified": true
  },
  {
    "id": "U1-Q28",
    "unit": 1,
    "question": "A simple reflex agent chooses an action mainly on the basis of:",
    "options": {
      "A": "The current percept and condition-action rules",
      "B": "The complete future of the environment",
      "C": "A utility function only",
      "D": "A learning element only"
    },
    "correctAnswer": "A",
    "explanation": "A simple reflex agent ignores percept history and selects actions based solely on the current percept using condition-action (if-then) rules.",
    "verified": true
  },
  {
    "id": "U1-Q29",
    "unit": 1,
    "question": "A model-based reflex agent differs from a simple reflex agent because it:",
    "options": {
      "A": "Maintains an internal state to represent aspects of the world",
      "B": "Has no sensors",
      "C": "Never uses rules",
      "D": "Cannot work in partially observable environments"
    },
    "correctAnswer": "A",
    "explanation": "A model-based reflex agent maintains an internal state that tracks aspects of the world not currently visible in the latest percept.",
    "verified": true
  },
  {
    "id": "U1-Q30",
    "unit": 1,
    "question": "Which agent type improves its performance by learning from experience?",
    "options": {
      "A": "Learning agent",
      "B": "Table-driven agent only",
      "C": "Simple reflex agent only",
      "D": "Fixed hardware agent"
    },
    "correctAnswer": "A",
    "explanation": "A learning agent includes a learning element that uses feedback from a critic to improve its performance over time from experience.",
    "verified": true
  }
];
