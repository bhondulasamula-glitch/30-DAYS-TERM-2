import React, { useEffect, useMemo, useState } from 'react';
import {
  Award,
  BookOpen,
  Calendar,
  CheckCircle,
  CheckSquare,
  ChevronDown,
  Circle,
  Clock,
  Code,
  Compass,
  Cpu,
  MapPin,
  Radio,
  Terminal,
  Zap,
} from 'lucide-react';

const INITIAL_SCHEDULE = [
  {
    id: 1,
    day: 'Day 1',
    theme: 'Foundations & Number Systems',
    morning: {
      subject: 'CSE 105: Structured Programming',
      topics: [
        'Introduction to computer programming: Programming Concepts.',
        'Program Development Stages.',
        'Structured Programming Language overview.',
        'Number System: binary, octal, decimal and hexadecimal systems.',
        'Number representation logic.',
      ],
    },
    afternoon: {
      subject: 'CSE 103: Digital Logic',
      topics: [
        'Binary Systems: Number systems, complements and codes.',
        'Digital and Boolean logic design introduction.',
        'Boolean algebra basics and postulates.',
        "De-Morgan's theorems.",
      ],
    },
    evening: {
      subject: 'CSE 106: Programming Lab',
      tasks: [
        'Basic programming Structures: Mathematical problems using printf, scanf.',
        'Verify Basic Logic Gates and Truth Tables of the Logic Gates (CSE 104 crossover).',
      ],
    },
    goal: 'Master base conversions and understand fundamental program flow.',
    completed: false,
  },
  {
    id: 2,
    day: 'Day 2',
    theme: 'Semiconductors & Vector Basics',
    morning: {
      subject: 'EECE 169: Electronics',
      topics: [
        'Introduction to semiconductors: p type and n type semiconductors.',
        'p-n junction diode characteristics.',
        'Energy band diagrams and doping principles.',
      ],
    },
    afternoon: {
      subject: 'MATH 105: Vector Analysis',
      topics: [
        'Definition of vector, scalars, direction ratios.',
        'Addition and subtraction of vectors.',
        'Multiplication of vectors by scalars.',
        'Position vector of a point.',
      ],
    },
    evening: {
      subject: 'EECE 170: Electronics Lab',
      tasks: [
        'Study of Diode Characteristics using Hardware implementation.',
        'Simulation of Diode in PSpice Schematics.',
        'Solve textbook vector addition/subtraction proofs.',
      ],
    },
    goal: 'Visualize p-n junctions and master scalar/vector coordinate math.',
    completed: false,
  },
  {
    id: 3,
    day: 'Day 3',
    theme: 'C Operators & Logic Gates',
    morning: {
      subject: 'CSE 105: Structured Programming',
      topics: [
        'Data types and their memory allocation.',
        'Operators (includes bitwise operators), Expressions.',
        'Basic Input/output functions.',
        "Control Structure: 'if else', 'switch', Flow Charts.",
      ],
    },
    afternoon: {
      subject: 'CSE 103: Digital Logic',
      topics: [
        'Logic gates and their truth tables.',
        'Canonical forms (Sum of Products, Product of Sums).',
        'Combinational logic circuits overview.',
        'Minimization techniques introduction.',
      ],
    },
    evening: {
      subject: 'CSE 106: Programming Lab',
      tasks: [
        'Introduction to data types, mathematical problems using data types, data type conversion.',
        "Practice Problems on 'if else', 'else if', 'switch', and Nested 'if else'.",
      ],
    },
    goal: 'Write conditional branching code and draw canonical logic circuits.',
    completed: false,
  },
  {
    id: 4,
    day: 'Day 4',
    theme: 'Diodes & Vector Products',
    morning: {
      subject: 'EECE 169: Electronics',
      topics: [
        'Diode applications: Half and full wave rectifiers.',
        'Ripple factor and related mathematical problems.',
        'Clipping and clamping circuits.',
        'Diodes in voltage multiplier circuit (doubler, tripler, quadrupler).',
      ],
    },
    afternoon: {
      subject: 'MATH 105: Vector Analysis',
      topics: [
        'Scalar and vector products of two vectors.',
        'Geometrical interpretation of dot and cross products.',
        'Triple products and multiple products.',
        'Linear dependence and independence of vectors.',
      ],
    },
    evening: {
      subject: 'EECE 170: Electronics Lab',
      tasks: [
        'Implementation of Diode Rectifier Circuits.',
        'Study rectification characteristics using hardware and PSpice Schematics.',
        'Calculate cross products and prove linear independence.',
      ],
    },
    goal: 'Calculate rectifier efficiency and master vector cross products.',
    completed: false,
  },
  {
    id: 5,
    day: 'Day 5',
    theme: 'Loops & Boolean Minimization',
    morning: {
      subject: 'CSE 105: Structured Programming',
      topics: [
        'Control Structure: Loop concepts.',
        'For Loop, While Loop, Do-While Loop.',
        'Nested Loops structure and execution flow.',
      ],
    },
    afternoon: {
      subject: 'CSE 103: Digital Logic',
      topics: [
        'Simplification of Boolean Functions: The Map Methods (Karnaugh map).',
        'Product of sum simplification.',
        'The NAND, NOR implementation.',
        "The don't care implementation.",
      ],
    },
    evening: {
      subject: 'CSE 106: Programming Lab',
      tasks: [
        'Practice Problems on Loop - For, Do While.',
        'Practice Problems on Nested Loop.',
        'CSE 104 Lab: Design and implementation of Logic Circuits using K-maps (7 Segment Display).',
      ],
    },
    goal: 'Print complex patterns using nested loops and minimize 4-variable K-Maps.',
    completed: false,
  },
  {
    id: 6,
    day: 'Day 6',
    theme: 'BJT Basics & Vector Calculus',
    morning: {
      subject: 'EECE 169: Electronics',
      topics: [
        'Regulated power supply using Zener diode.',
        'Bipolar Junction Transistor (BJT): Principle of operation, construction.',
        'BJT I-V characteristics, operating regions.',
        'Transistor circuit configurations (CE, CB, CC).',
      ],
    },
    afternoon: {
      subject: 'MATH 105: Vector Analysis',
      topics: [
        'Differentiation of vectors.',
        'Gradient of scalar functions.',
        'Divergence and curl of point functions.',
        'Physical significance of gradient, divergence and curl.',
      ],
    },
    evening: {
      subject: 'EECE 170: Electronics Lab',
      tasks: [
        'Construction of n-p-n CE (common emitter) and CB (common base) transistor.',
        'Determine input and output characteristics using Hardware/PSpice.',
        'Solve math problems on vector divergence and curl.',
      ],
    },
    goal: 'Understand BJT active and cutoff regions and calculate 3D vector gradients.',
    completed: false,
  },
  {
    id: 7,
    day: 'Day 7',
    theme: 'Consolidation & Lab Focus',
    morning: {
      subject: 'CSE 105 & CSE 103',
      topics: [
        "Review syntax rules for 'if-else', 'switch', and 'loops'.",
        'Review logic gate truth tables, K-map grouping rules, and NAND/NOR logic.',
      ],
    },
    afternoon: {
      subject: 'EECE 169 & MATH 105',
      topics: [
        'Review p-n junction math, ripple factor formulas, and Zener diode regulation.',
        'Review vector dot/cross products, gradient, divergence, and curl.',
      ],
    },
    evening: {
      subject: 'Sessional Catch-up',
      tasks: [
        'Complete all pending reports for CSE 106, CSE 104, and EECE 170.',
        'Prepare for upcoming Lab Quizzes.',
      ],
    },
    goal: 'Ensure strong retention of Week 1 foundational topics.',
    completed: false,
  },
  {
    id: 8,
    day: 'Day 8',
    theme: 'Arrays & Tabulation Method',
    morning: {
      subject: 'CSE 105: Structured Programming',
      topics: [
        'Arrays: Introduction to arrays.',
        'One-dimensional array declaration and manipulation.',
        'Multi-dimensional array (matrices).',
        'Character array / string operations.',
      ],
    },
    afternoon: {
      subject: 'CSE 103: Digital Logic',
      topics: [
        'The tabulation method (Quine-McCluskey).',
        'Combinational Logic: Arithmetic and data handling logic circuits.',
        'Adder, Subtractor, Comparator.',
        'Decoders and encoders.',
      ],
    },
    evening: {
      subject: 'CSE 106: Programming Lab',
      tasks: [
        'Practice Problems on One-dimensional array and Multi-dimensional array.',
        'Practice Problems on Character array/String.',
        'CSE 104 Lab: Experiments Based on Adder/Subtractor and Encoder/Decoder.',
      ],
    },
    goal: 'Code matrix addition in C and design full-adder logic circuits.',
    completed: false,
  },
  {
    id: 9,
    day: 'Day 9',
    theme: 'BJT Biasing & Vector Integrals',
    morning: {
      subject: 'EECE 169: Electronics',
      topics: [
        'BJT biasing circuits, BJT as an amplifier.',
        'Load lines and biasing the BJT for discrete circuits.',
        'Small signal equivalent circuit models.',
        'BJT as a switch and mathematical problems.',
      ],
    },
    afternoon: {
      subject: 'MATH 105: Vector Analysis',
      topics: ['Integration of vectors.', 'Line integral.', 'Surface integral.', 'Volume integral.'],
    },
    evening: {
      subject: 'Problem Solving',
      tasks: [
        'Calculate Q-points for BJT voltage divider bias circuits.',
        'Evaluate line integrals over specific vector fields.',
        'Review PSpice simulation steps for BJT amplifiers.',
      ],
    },
    goal: 'Master BJT DC load lines and solve spatial vector integrals.',
    completed: false,
  },
  {
    id: 10,
    day: 'Day 10',
    theme: 'Functions & Multiplexers',
    morning: {
      subject: 'CSE 105: Structured Programming',
      topics: [
        'Function: Function definition.',
        'Function declaration (prototypes).',
        'Function call execution flow.',
        'Recursion overview.',
      ],
    },
    afternoon: {
      subject: 'CSE 103: Digital Logic',
      topics: [
        'Combinational Logic: Multiplexers and de-multiplexers.',
        'Sequential Logic introduction.',
        'Flip-flops (SR, D, JK, T).',
        'Race around problems in flip-flops.',
      ],
    },
    evening: {
      subject: 'CSE 106 & 104 Lab',
      tasks: [
        'CSE 106 Lab: Practice Problems on Function, Parameter Passing Convention, Recursion.',
        'CSE 104 Lab: Design and implementation of Combinational circuit using Multiplexer.',
        'CSE 104 Lab: Design and implement Flip Flop using basic gates.',
      ],
    },
    goal: 'Write recursive C functions and trace JK flip-flop timing diagrams.',
    completed: false,
  },
  {
    id: 11,
    day: 'Day 11',
    theme: 'BJT Amplifiers & Matrix Intro',
    morning: {
      subject: 'EECE 169: Electronics',
      topics: [
        'BJTs at low frequencies.',
        'Hybrid model - h parameters.',
        'Simplified hybrid model.',
        'Small signal analysis of single and multi-stage amplifiers, frequency response.',
      ],
    },
    afternoon: {
      subject: 'MATH 105: Matrix',
      topics: [
        'Definition of matrix, different types of matrices.',
        'Algebra of matrices, multiplication of matrices.',
        'Transpose and adjoint of a matrix.',
        'Inverse of a matrix.',
      ],
    },
    evening: {
      subject: 'Calculations',
      tasks: [
        'Solve BJT h-parameter math problems (Input impedance, Output impedance, Voltage Gain).',
        'Calculate the inverse of 3x3 matrices by hand using adjoints.',
      ],
    },
    goal: 'Calculate AC voltage gain using h-parameters and invert matrices.',
    completed: false,
  },
  {
    id: 12,
    day: 'Day 12',
    theme: 'Pointers & Counters',
    morning: {
      subject: 'CSE 105: Structured Programming',
      topics: [
        'Pointer: Different types of pointers.',
        'Pass pointer as arguments.',
        'Call by value vs call by reference.',
        'Memory addressing concepts.',
      ],
    },
    afternoon: {
      subject: 'CSE 103: Digital Logic',
      topics: [
        'Counters: Asynchronous counters (Ripple).',
        'Synchronous counters and their applications.',
        'Registers, Counters and the memory Unit.',
        'Registers and basic memory unit, Shift registers.',
      ],
    },
    evening: {
      subject: 'CSE 106 & 104 Lab',
      tasks: [
        'CSE 106 Lab: Practice problems on Different types of pointers, pass pointer as arguments.',
        'CSE 104 Lab: Design and implement counters, registers using Flip-Flops.',
      ],
    },
    goal: 'Manipulate memory directly in C and design synchronous Mod-N counters.',
    completed: false,
  },
  {
    id: 13,
    day: 'Day 13',
    theme: 'FETs & Vector Theorems',
    morning: {
      subject: 'EECE 169: Electronics',
      topics: [
        'Field Effect Transistor (FET): Principle of operation of JFET and MOSFET.',
        'Depletion and enhancement type NMOS and PMOS.',
        'Threshold voltage, Body effect, current-voltage characteristics.',
      ],
    },
    afternoon: {
      subject: 'MATH 105: Vector Analysis',
      topics: [
        "Green's theorem in the plane.",
        "Stoke's theorem.",
        "Gauss's divergence theorem.",
        'Applications of vector theorems.',
      ],
    },
    evening: {
      subject: 'EECE 170: Electronics Lab',
      tasks: [
        'Study of Characteristics of Junction Field Effect Transistor (JFET) using Hardware/PSpice.',
        "Apply Gauss's theorem to verify volume integrals analytically.",
      ],
    },
    goal: "Understand MOSFET channels and prove Gauss's Divergence theorem.",
    completed: false,
  },
  {
    id: 14,
    day: 'Day 14',
    theme: 'Mid-Term Review',
    morning: {
      subject: 'Programming & Logic',
      topics: [
        'Review array sorting, pointer arithmetic, and recursive call stacks.',
        'Review Flip-flop excitation tables and shift register data flows.',
      ],
    },
    afternoon: {
      subject: 'Electronics & Math',
      topics: [
        'Review JFET/MOSFET characteristics and BJT small signal analysis.',
        'Review Matrix multiplication and Vector integration theorems.',
      ],
    },
    evening: {
      subject: 'Mock Assessment',
      tasks: [
        'Solve 2 previous term mid-term questions for each of the 4 subjects.',
        'Self-grade and identify weak spots.',
      ],
    },
    goal: 'Simulate mid-term exam conditions for all 4 core subjects.',
    completed: false,
  },
  {
    id: 15,
    day: 'Day 15',
    theme: 'DMA & Sequential Design',
    morning: {
      subject: 'CSE 105: Structured Programming',
      topics: [
        'Dynamic Memory Allocation: Concepts of Heap vs Stack.',
        'Malloc (Memory Allocation).',
        'Calloc (Contiguous Allocation).',
        'Free and Realloc.',
      ],
    },
    afternoon: {
      subject: 'CSE 103: Digital Logic',
      topics: [
        'Design of sequential circuit.',
        'State diagram.',
        'Synchronous and asynchronous logic design.',
      ],
    },
    evening: {
      subject: 'CSE 106 Lab',
      tasks: [
        'Dynamically allocate memory using calloc, malloc, free, realloc for variable-sized arrays.',
        'Draw state diagrams for specific bit-sequence detectors.',
      ],
    },
    goal: 'Allocate memory at runtime in C and construct state transition diagrams.',
    completed: false,
  },
  {
    id: 16,
    day: 'Day 16',
    theme: 'FET Models & Matrix Rank',
    morning: {
      subject: 'EECE 169: Electronics',
      topics: [
        'Biasing of FETs.',
        'Low and high frequency models of FETs.',
        'Switching circuits using FETs.',
        'Introduction to CMOS circuits.',
      ],
    },
    afternoon: {
      subject: 'MATH 105: Matrix',
      topics: [
        'Rank of a matrix.',
        'Elementary transformation.',
        'System of Linear Equations.',
        'Linear dependence and independence of vectors via matrix.',
      ],
    },
    evening: {
      subject: 'Problem Solving',
      tasks: [
        'Solve linear equations using row echelon form (Gaussian elimination).',
        'Calculate FET transconductance and voltage gain.',
      ],
    },
    goal: 'Solve 3-variable equations with matrices and map CMOS logic gates.',
    completed: false,
  },
  {
    id: 17,
    day: 'Day 17',
    theme: 'Structures & State Machines',
    morning: {
      subject: 'CSE 105: Structured Programming',
      topics: ['User defined data types.', 'Structures (struct).', 'Unions.', 'Enumerations (enum).'],
    },
    afternoon: {
      subject: 'CSE 103: Digital Logic',
      topics: ['Mealy and Moor machines.', 'State minimizations.', 'State assignments.'],
    },
    evening: {
      subject: 'CSE 106 Lab',
      tasks: [
        'Practice problem on User Defined Data Types: Structure, Union.',
        'Minimize state tables and map state assignments to flip-flops.',
      ],
    },
    goal: 'Create complex data objects in C and minimize Mealy/Moore machines.',
    completed: false,
  },
  {
    id: 18,
    day: 'Day 18',
    theme: 'OP-AMPS & Eigenvalues',
    morning: {
      subject: 'EECE 169: Electronics',
      topics: [
        'Operational Amplifiers (OP-AMPS) basics.',
        'Linear applications of OPAMPs.',
        'Gain, input and output impedances.',
      ],
    },
    afternoon: {
      subject: 'MATH 105: Matrix',
      topics: [
        'Matrix polynomials.',
        'Determination of characteristic roots and vectors.',
        'Eigen-values and eigen-vectors.',
        'Caley-Hamilton theorem concepts and problems.',
      ],
    },
    evening: {
      subject: 'EECE 170: Electronics Lab',
      tasks: [
        'Mathematical operations using OP-AMP (Adder and Subtractor) using hardware/PSpice.',
        'Solve for Eigenvalues of a 3x3 matrix.',
      ],
    },
    goal: 'Master OP-AMP adder/subtractor math and find matrix Eigenvectors.',
    completed: false,
  },
  {
    id: 19,
    day: 'Day 19',
    theme: 'File I/O & Pulse Logic',
    morning: {
      subject: 'CSE 105: Structured Programming',
      topics: ['File I/O basics.', 'Read from files.', 'Write to files.', 'Append to files.'],
    },
    afternoon: {
      subject: 'CSE 103: Digital Logic',
      topics: ['Pulse mode logic.', 'Fundamental mode design.'],
    },
    evening: {
      subject: 'CSE 106 Lab',
      tasks: [
        'File I/O programming problems: Store student structure data into a text file.',
        'Analyze fundamental mode asynchronous sequential circuits.',
      ],
    },
    goal: 'Achieve persistent data storage in C and understand asynchronous hazards.',
    completed: false,
  },
  {
    id: 20,
    day: 'Day 20',
    theme: 'Filters & 2D Geometry Basics',
    morning: {
      subject: 'EECE 169: Electronics',
      topics: [
        'OP-AMPS: active filters.',
        'Frequency response of OP-AMPs.',
        'Noise in operational amplifiers.',
      ],
    },
    afternoon: {
      subject: 'MATH 105: Coordinate Geometry',
      topics: [
        'Introduction to geometry, rectangular co-ordinates.',
        'Angle between two lines.',
        'Transformation of co-ordinates, changes of axes.',
        'Pair of straight lines.',
      ],
    },
    evening: {
      subject: 'EECE 170: Electronics Lab',
      tasks: [
        'Mathematical operations using OP-AMP (Integrator and Differentiator) using hardware/PSpice.',
        'Calculate shifts in coordinate axes.',
      ],
    },
    goal: 'Simulate OP-AMP Integrators and map geometric coordinate transformations.',
    completed: false,
  },
  {
    id: 21,
    day: 'Day 21',
    theme: 'Preprocessors & PLA',
    morning: {
      subject: 'CSE 105: Structured Programming',
      topics: ['Header file and Preprocessors.', 'Creating custom header files.', 'Error Handling: Exception handling.'],
    },
    afternoon: {
      subject: 'CSE 103: Digital Logic',
      topics: ['Programmable Logic Arrays (PLA).', 'PLA design using MSI and LSI components.'],
    },
    evening: {
      subject: 'Code & Design',
      tasks: [
        'Break a monolithic C program into multiple files using custom .h headers.',
        'Implement a Boolean function using a PLA structure.',
      ],
    },
    goal: 'Write modular C applications and design hardware using PLA tables.',
    completed: false,
  },
  {
    id: 22,
    day: 'Day 22',
    theme: 'Oscillators & Conics',
    morning: {
      subject: 'EECE 169: Electronics',
      topics: [
        'Introduction to oscillators.',
        'Basic Principle of oscillation.',
        'Concepts of negative feedback.',
        'Different type of oscillators.',
      ],
    },
    afternoon: {
      subject: 'MATH 105: Coordinate Geometry',
      topics: [
        'General equation of second degree and reduction to its standard forms.',
        'Properties of conics.',
        'Homogeneous equation of second degree.',
      ],
    },
    evening: {
      subject: 'Problem Solving',
      tasks: [
        'Calculate oscillator frequencies based on RC/LC feedback networks.',
        "Reduce 2nd degree equations to identify if it's a parabola, ellipse, or hyperbola.",
      ],
    },
    goal: 'Understand Barkhausen criteria for oscillation and classify conic sections.',
    completed: false,
  },
  {
    id: 23,
    day: 'Day 23',
    theme: 'Power Devices & Circles',
    morning: {
      subject: 'EECE 169: Electronics',
      topics: [
        'Characteristics and applications of SCR (Silicon Controlled Rectifier).',
        'TRIAC characteristics.',
        'DIAC characteristics.',
        'UJT (Unijunction Transistor).',
      ],
    },
    afternoon: {
      subject: 'MATH 105: Coordinate Geometry',
      topics: [
        'Angle between straight lines.',
        'Pair of lines joining the origin to the point of intersection of two given curves.',
        'Equations of parabola, ellipse in Cartesian and polar coordinates.',
      ],
    },
    evening: {
      subject: 'Final Math Drill',
      tasks: [
        'Solve polar coordinate conversions for ellipses.',
        'Review SCR triggering mechanics and UJT relaxation oscillators.',
      ],
    },
    goal: 'Master industrial power switching devices and Cartesian/Polar conversions.',
    completed: false,
  },
  {
    id: 24,
    day: 'Day 24',
    theme: 'System of Circles & IC Fab',
    morning: {
      subject: 'MATH 105: Coordinate Geometry',
      topics: ['Circles.', 'System of circles (radical axes, coaxial circles, limiting points).'],
    },
    afternoon: {
      subject: 'EECE 169: Electronics',
      topics: ['Introduction to IC fabrication processes.', 'Review of all electronics components.'],
    },
    evening: {
      subject: 'CSE 106 Lab Project',
      tasks: [
        'Finalize and polish the Group Project on Structured Programming Language.',
        'Prepare the presentation for the project.',
      ],
    },
    goal: 'Understand radical axes geometry and memorize IC fabrication steps.',
    completed: false,
  },
  {
    id: 25,
    day: 'Day 25',
    theme: '3D Geometry Finalization',
    morning: {
      subject: 'MATH 105: Coordinate Geometry',
      topics: [
        'Three dimensional co-ordinate system.',
        'Direction cosines, projections.',
        'The plane (angle between two planes, parallel & perpendicular plane, distance of a point from a plane).',
      ],
    },
    afternoon: {
      subject: 'MATH 105: Coordinate Geometry',
      topics: ['Standard equation of sphere.', 'Ellipsoid.', 'Hyperboloid.'],
    },
    evening: {
      subject: 'Geometry Drill',
      tasks: [
        'Solve for the shortest distance between a point and a 3D plane.',
        'Map standard equations to 3D surfaces.',
      ],
    },
    goal: 'Master 3D spatial calculations and surface equations.',
    completed: false,
  },
  {
    id: 26,
    day: 'Day 26',
    theme: 'Programming Syllabus Sweep',
    morning: {
      subject: 'CSE 105: Structured Programming',
      topics: ['Syllabus Sweep: Operators, Arrays, Strings, Functions, Pointers, DMA, Structs, File I/O.'],
    },
    afternoon: {
      subject: 'CSE 106: Sessional',
      topics: [
        'Run through all 14 Lab experiment codes from memory.',
        'Ensure deep understanding of segmentation faults and pointer bugs.',
      ],
    },
    evening: {
      subject: 'Mock Test',
      tasks: ['Solve 3 rigorous C programming questions on paper.'],
    },
    goal: 'Ensure strong readiness for CSE 105 theory and CSE 106 practical tests.',
    completed: false,
  },
  {
    id: 27,
    day: 'Day 27',
    theme: 'Digital Logic Syllabus Sweep',
    morning: {
      subject: 'CSE 103: Digital Logic',
      topics: ['Syllabus Sweep: Boolean Algebra, K-Maps, Encoders, Decoders, Mux.'],
    },
    afternoon: {
      subject: 'CSE 103: Digital Logic',
      topics: ['Syllabus Sweep: Flip-flops, Counters, Registers, State Diagrams, Mealy/Moore.'],
    },
    evening: {
      subject: 'Mock Test',
      tasks: ['Solve a full past paper for CSE 103 under timed conditions.'],
    },
    goal: 'Solidify both combinational and sequential digital circuit design.',
    completed: false,
  },
  {
    id: 28,
    day: 'Day 28',
    theme: 'Electronics Syllabus Sweep',
    morning: {
      subject: 'EECE 169: Electronics',
      topics: ['Syllabus Sweep: Diodes, Rectifiers, Zener, BJT operation, biasing, small signal models.'],
    },
    afternoon: {
      subject: 'EECE 169 & EECE 170',
      topics: ['Syllabus Sweep: FETs, OP-AMPs, Oscillators, SCR/TRIAC.', 'Review all 7 hardware/PSpice lab reports.'],
    },
    evening: {
      subject: 'Mock Test',
      tasks: ['Solve a full past paper for EECE 169 under timed conditions.'],
    },
    goal: 'Verify ability to calculate complex AC/DC parameters for active components.',
    completed: false,
  },
  {
    id: 29,
    day: 'Day 29',
    theme: 'Math Syllabus Sweep',
    morning: {
      subject: 'MATH 105: Vector Analysis & Matrix',
      topics: [
        'Syllabus Sweep: Dot/Cross products, Gradient, Divergence, Curl, Integration theorems.',
        'Syllabus Sweep: Matrix rank, Eigenvalues, Caley-Hamilton.',
      ],
    },
    afternoon: {
      subject: 'MATH 105: Coordinate Geometry',
      topics: ['Syllabus Sweep: 2D transformations, Conic sections, Circles, 3D planes, Spheres.'],
    },
    evening: {
      subject: 'Mock Test',
      tasks: ['Solve a full past paper for MATH 105 under timed conditions.'],
    },
    goal: 'Finalize mathematical theorems and geometry formulas.',
    completed: false,
  },
  {
    id: 30,
    day: 'Day 30',
    theme: 'The Final Polish',
    morning: {
      subject: 'All Subjects',
      topics: [
        'Review the mistake log from Days 26-29 mock exams.',
        'Memorize crucial formulas: BJT h-parameters, vector theorems, conic equations, pointer syntax.',
      ],
    },
    afternoon: {
      subject: 'Mental Prep',
      topics: [
        'Organize all lab reports for final submission.',
        'Do NOT learn any new topics. Rely on the 29 days of foundation.',
      ],
    },
    evening: {
      subject: 'Rest',
      tasks: ['Pack stationery, calculators, and IDs.', 'Get a full 8 hours of sleep.'],
    },
    goal: 'Achieve absolute mental clarity before the exams begin.',
    completed: false,
  },
];

function safeRead(key, fallback) {
  if (typeof window === 'undefined') return fallback;
  try {
    const value = window.localStorage.getItem(key);
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // ignore storage failures
  }
}

function getDhakaParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Dhaka',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  }).formatToParts(date);

  const pick = (type) => parts.find((part) => part.type === type)?.value || '00';

  return {
    year: Number(pick('year')),
    month: Number(pick('month')),
    day: Number(pick('day')),
    hour: Number(pick('hour')),
    minute: Number(pick('minute')),
    second: Number(pick('second')),
  };
}

function dhakaDateStamp(date = new Date()) {
  const p = getDhakaParts(date);
  return `${p.year}-${String(p.month).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`;
}

function formatDhakaClock(parts) {
  const h12 = ((parts.hour + 11) % 12) + 1;
  const suffix = parts.hour >= 12 ? 'PM' : 'AM';
  return `${String(h12).padStart(2, '0')}:${String(parts.minute).padStart(2, '0')}:${String(parts.second).padStart(2, '0')} ${suffix}`;
}

function clampDay(day) {
  return Math.max(1, Math.min(30, day));
}

function validateScheduleShape(schedule) {
  if (!Array.isArray(schedule)) return false;
  if (schedule.length !== 30) return false;
  return schedule.every((item) => {
    return (
      typeof item.id === 'number' &&
      typeof item.day === 'string' &&
      item.morning &&
      item.afternoon &&
      item.evening &&
      Array.isArray(item.morning.topics) &&
      Array.isArray(item.afternoon.topics) &&
      Array.isArray(item.evening.tasks)
    );
  });
}

const scheduleShapeIsValid = validateScheduleShape(INITIAL_SCHEDULE);

function getSubjectIcon(subject) {
  if (subject.includes('CSE 105') || subject.includes('CSE 106')) {
    return <Code className="w-5 h-5 mr-2" />;
  }
  if (subject.includes('EECE')) {
    return <Zap className="w-5 h-5 mr-2" />;
  }
  if (subject.includes('CSE 103')) {
    return <Cpu className="w-5 h-5 mr-2" />;
  }
  if (subject.includes('MATH')) {
    return <Compass className="w-5 h-5 mr-2" />;
  }
  return <BookOpen className="w-5 h-5 mr-2" />;
}

function getSubjectColor(subject) {
  if (subject.includes('CSE 105') || subject.includes('CSE 106')) {
    return 'bg-blue-50 text-blue-900 border-blue-200';
  }
  if (subject.includes('CSE 103')) {
    return 'bg-purple-50 text-purple-900 border-purple-200';
  }
  if (subject.includes('EECE')) {
    return 'bg-emerald-50 text-emerald-900 border-emerald-200';
  }
  if (subject.includes('MATH')) {
    return 'bg-orange-50 text-orange-900 border-orange-200';
  }
  return 'bg-slate-50 text-slate-900 border-slate-200';
}

function SectionCard({ label, subject, items, current, kind }) {
  const cardClass = current
    ? 'border-2 border-emerald-400 shadow-emerald-100/50 bg-white scale-[1.01]'
    : `border-2 ${getSubjectColor(subject)}`;

  return (
    <div className="space-y-3 relative">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500 bg-slate-200 px-3 py-1.5 rounded-md inline-flex">
          <Calendar className="w-4 h-4" />
          {label}
        </div>
        {current ? (
          <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-600 bg-emerald-50 border border-emerald-200 px-2 py-1 rounded-md animate-pulse">
            <Radio className="w-3.5 h-3.5" />
            LIVE NOW
          </div>
        ) : null}
      </div>

      <div className={`p-5 rounded-xl shadow-sm transition-all duration-500 ${cardClass}`}>
        <div className="font-extrabold text-lg flex items-center mb-4 border-b border-current pb-2 opacity-90">
          {kind === 'evening' ? <CheckSquare className="w-5 h-5 mr-2" /> : getSubjectIcon(subject)}
          {subject}
        </div>
        <ul className="space-y-2.5">
          {items.map((item, index) => (
            <li key={`${subject}-${index}`} className="flex items-start font-medium text-[15px] leading-snug">
              <span className="mr-2.5 mt-1 text-current opacity-60">{kind === 'evening' ? '→' : '•'}</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function SubjectAnalysisCard({ title, subtitle, theoryCount, practicalCount, days, colorClass }) {
  return (
    <div className={`rounded-2xl border p-5 shadow-sm ${colorClass}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-extrabold tracking-tight">{title}</h3>
          <p className="text-sm mt-1 opacity-80">{subtitle}</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-black">{days}</div>
          <div className="text-xs font-bold uppercase tracking-widest opacity-70">Days</div>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div className="rounded-xl bg-white/70 p-3 border border-current/10">
          <div className="text-xs font-black uppercase tracking-widest opacity-60">Theory Points</div>
          <div className="text-2xl font-black mt-1">{theoryCount}</div>
        </div>
        <div className="rounded-xl bg-white/70 p-3 border border-current/10">
          <div className="text-xs font-black uppercase tracking-widest opacity-60">Practice Tasks</div>
          <div className="text-2xl font-black mt-1">{practicalCount}</div>
        </div>
      </div>
    </div>
  );
}

function metricsAdd(target, dayId, count, practical) {
  target.days.add(dayId);
  if (practical) target.practicalCount += count;
  else target.theoryCount += count;
}

function AnalysisPanel({ schedule, currentDayNumber, progress, activeBlock }) {
  const metrics = useMemo(() => {
    const subjects = {
      programming: {
        title: 'SUBJ 1 · CSE 105 + CSE 106',
        subtitle: 'Structured Programming theory with sessional coding practice.',
        theoryCount: 0,
        practicalCount: 0,
        days: new Set(),
        colorClass: 'bg-blue-50 text-blue-950 border-blue-200',
      },
      electronics: {
        title: 'SUBJ 2 · EECE 169 + EECE 170',
        subtitle: 'Electronics devices, circuits, hardware implementation, and PSpice.',
        theoryCount: 0,
        practicalCount: 0,
        days: new Set(),
        colorClass: 'bg-emerald-50 text-emerald-950 border-emerald-200',
      },
      logic: {
        title: 'SUBJ 3 · CSE 103',
        subtitle: 'Boolean algebra, combinational logic, sequential logic, and design.',
        theoryCount: 0,
        practicalCount: 0,
        days: new Set(),
        colorClass: 'bg-purple-50 text-purple-950 border-purple-200',
      },
      math: {
        title: 'SUBJ 4 · MATH 105',
        subtitle: 'Vector analysis, matrix algebra, coordinate geometry, and 3D geometry.',
        theoryCount: 0,
        practicalCount: 0,
        days: new Set(),
        colorClass: 'bg-orange-50 text-orange-950 border-orange-200',
      },
    };

    const matchBucket = (subject) => {
      if (subject.includes('CSE 105') || subject.includes('CSE 106') || subject.includes('Programming')) return 'programming';
      if (subject.includes('EECE') || subject.includes('Electronics')) return 'electronics';
      if (subject.includes('CSE 103') || subject.includes('Logic')) return 'logic';
      if (subject.includes('MATH') || subject.includes('Matrix') || subject.includes('Geometry')) return 'math';
      return null;
    };

    schedule.forEach((day) => {
      const blocks = [
        { subject: day.morning.subject, items: day.morning.topics, practical: false },
        { subject: day.afternoon.subject, items: day.afternoon.topics, practical: false },
        { subject: day.evening.subject, items: day.evening.tasks, practical: true },
      ];

      blocks.forEach((block) => {
        const bucket = matchBucket(block.subject);
        if (!bucket) return;
        metricsAdd(subjects[bucket], day.id, block.items.length, block.practical);
      });
    });

    const totalTheory = schedule.reduce((sum, day) => sum + day.morning.topics.length + day.afternoon.topics.length, 0);
    const totalPractical = schedule.reduce((sum, day) => sum + day.evening.tasks.length, 0);
    const completedDays = schedule.filter((day) => day.completed).length;
    const today = schedule.find((day) => day.id === currentDayNumber) || schedule[0];

    return {
      subjectCards: Object.values(subjects).map((item) => ({
        ...item,
        days: item.days.size,
      })),
      totalTheory,
      totalPractical,
      completedDays,
      remainingDays: Math.max(0, schedule.length - completedDays),
      today,
      activeBlockLabel:
        activeBlock === 'morning'
          ? 'Morning Block is live now'
          : activeBlock === 'afternoon'
            ? 'Afternoon Block is live now'
            : activeBlock === 'evening'
              ? 'Evening Block is live now'
              : 'No live study block right now',
      progress,
    };
  }, [schedule, currentDayNumber, progress, activeBlock]);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
      <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-5 md:p-6">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
          <div>
            <div className="text-xs font-black uppercase tracking-[0.2em] text-indigo-600">Detailed Syllabus Analysis</div>
            <h2 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 mt-1">Complete 30-Day Breakdown with Dynamic Tracking</h2>
            <p className="text-slate-600 mt-2 max-w-3xl leading-relaxed">
              This tracker distributes the syllabus into a 1-month execution plan with detailed syllabus topics, dynamic current-day tracking,
              live block highlighting, progress tracking, and saved progress with localStorage.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 min-w-[280px]">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <div className="text-xs font-black uppercase tracking-widest text-slate-500">Theory Topics</div>
              <div className="text-3xl font-black text-slate-900 mt-1">{metrics.totalTheory}</div>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <div className="text-xs font-black uppercase tracking-widest text-slate-500">Practice Tasks</div>
              <div className="text-3xl font-black text-slate-900 mt-1">{metrics.totalPractical}</div>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <div className="text-xs font-black uppercase tracking-widest text-slate-500">Completed Days</div>
              <div className="text-3xl font-black text-slate-900 mt-1">{metrics.completedDays}</div>
            </div>
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <div className="text-xs font-black uppercase tracking-widest text-slate-500">Remaining Days</div>
              <div className="text-3xl font-black text-slate-900 mt-1">{metrics.remainingDays}</div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {metrics.subjectCards.map((card) => (
            <SubjectAnalysisCard
              key={card.title}
              title={card.title}
              subtitle={card.subtitle}
              theoryCount={card.theoryCount}
              practicalCount={card.practicalCount}
              days={card.days}
              colorClass={card.colorClass}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        <div className="xl:col-span-2 rounded-3xl bg-white border border-slate-200 shadow-sm p-5 md:p-6">
          <div className="text-xs font-black uppercase tracking-[0.2em] text-emerald-600">Today Analysis</div>
          <h3 className="text-2xl font-black tracking-tight text-slate-900 mt-1">
            {metrics.today.day} · {metrics.today.theme}
          </h3>
          <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-black uppercase tracking-widest text-slate-500">Morning Focus</div>
              <div className="font-bold text-slate-900 mt-2">{metrics.today.morning.subject}</div>
              <div className="text-sm text-slate-600 mt-2">{metrics.today.morning.topics.length} syllabus points</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-black uppercase tracking-widest text-slate-500">Afternoon Focus</div>
              <div className="font-bold text-slate-900 mt-2">{metrics.today.afternoon.subject}</div>
              <div className="text-sm text-slate-600 mt-2">{metrics.today.afternoon.topics.length} syllabus points</div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-black uppercase tracking-widest text-slate-500">Evening Focus</div>
              <div className="font-bold text-slate-900 mt-2">{metrics.today.evening.subject}</div>
              <div className="text-sm text-slate-600 mt-2">{metrics.today.evening.tasks.length} lab or practice tasks</div>
            </div>
          </div>
          <div className="mt-5 rounded-2xl bg-indigo-950 text-white p-5">
            <div className="text-xs font-black uppercase tracking-[0.2em] text-indigo-300">Daily Outcome</div>
            <p className="text-lg font-bold mt-2 leading-relaxed">{metrics.today.goal}</p>
          </div>
        </div>

        <div className="rounded-3xl bg-white border border-slate-200 shadow-sm p-5 md:p-6">
          <div className="text-xs font-black uppercase tracking-[0.2em] text-purple-600">Dynamic Status</div>
          <h3 className="text-2xl font-black tracking-tight text-slate-900 mt-1">Real-Time Study Engine</h3>
          <div className="mt-5 space-y-4">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-black uppercase tracking-widest text-slate-500">Current Day Tracking</div>
              <div className="text-3xl font-black text-slate-900 mt-1">Day {currentDayNumber}</div>
              <p className="text-sm text-slate-600 mt-2">Automatically calculated from the saved start date using Dhaka time.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-black uppercase tracking-widest text-slate-500">Live Block Highlighting</div>
              <div className="text-lg font-black text-emerald-700 mt-1">{metrics.activeBlockLabel}</div>
              <p className="text-sm text-slate-600 mt-2">The app highlights morning, afternoon, or evening study windows in real time.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-black uppercase tracking-widest text-slate-500">Progress Tracking</div>
              <div className="text-3xl font-black text-slate-900 mt-1">{metrics.progress}%</div>
              <p className="text-sm text-slate-600 mt-2">Completion increases as each day is checked off.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-xs font-black uppercase tracking-widest text-slate-500">Saved with localStorage</div>
              <div className="text-lg font-black text-slate-900 mt-1">Persistent across refresh</div>
              <p className="text-sm text-slate-600 mt-2">Saved completion state and start date keep the plan stable between sessions.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DayCard({ day, isExpanded, isCompleted, isCurrentDay, activeBlock, onToggleExpand, onToggleComplete }) {
  const containerClass = isCompleted
    ? 'border-indigo-200 bg-indigo-50 shadow-sm opacity-85'
    : isCurrentDay
      ? 'border-indigo-400 bg-white shadow-lg ring-2 ring-indigo-100'
      : 'border-slate-300 bg-white shadow-md hover:shadow-lg';

  return (
    <div className={`border-2 rounded-xl overflow-hidden transition-all duration-300 ${containerClass}`}>
      <div className="flex items-center justify-between p-4 md:p-6 cursor-pointer select-none relative" onClick={onToggleExpand}>
        {isCurrentDay && !isCompleted ? (
          <div className="absolute top-0 left-0 w-1.5 h-full bg-indigo-500" />
        ) : null}

        <div className="flex items-center gap-4 md:gap-6 pl-2">
          <button
            onClick={onToggleComplete}
            className={`flex-shrink-0 focus:outline-none transition-transform duration-300 hover:scale-110 z-10 ${
              isCompleted ? 'text-indigo-600' : 'text-slate-300 hover:text-indigo-400'
            }`}
            aria-label={isCompleted ? `Mark ${day.day} as incomplete` : `Mark ${day.day} as complete`}
          >
            {isCompleted ? <CheckCircle className="w-8 h-8" /> : <Circle className="w-8 h-8" />}
          </button>

          <div>
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-3">
              <h2 className={`font-black text-xl md:text-2xl tracking-tight flex items-center gap-2 ${isCompleted ? 'text-indigo-900 line-through' : 'text-slate-900'}`}>
                {day.day}
                {isCurrentDay && !isCompleted ? (
                  <span className="text-[10px] bg-indigo-600 text-white px-2 py-1 rounded-full uppercase tracking-widest -translate-y-[2px]">
                    Today
                  </span>
                ) : null}
              </h2>
              <span className="text-sm font-bold text-slate-600 px-3 py-1 rounded-md bg-slate-100 border border-slate-200 shadow-sm inline-block">
                {day.theme}
              </span>
            </div>
          </div>
        </div>

        <div className={isExpanded ? 'transition-transform duration-300 rotate-180' : 'transition-transform duration-300'}>
          <ChevronDown className={isCompleted ? 'w-7 h-7 text-indigo-400' : 'w-7 h-7 text-slate-400'} />
        </div>
      </div>

      {isExpanded ? (
        <div className="border-t-2 border-slate-100 p-5 md:p-8 bg-slate-50 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <SectionCard
              label="Morning Block (8AM - 12PM)"
              subject={day.morning.subject}
              items={day.morning.topics}
              current={isCurrentDay && activeBlock === 'morning'}
              kind="morning"
            />

            <SectionCard
              label="Afternoon Block (2PM - 5PM)"
              subject={day.afternoon.subject}
              items={day.afternoon.topics}
              current={isCurrentDay && activeBlock === 'afternoon'}
              kind="afternoon"
            />

            <div className="lg:col-span-2">
              <SectionCard
                label="Evening Lab & Sessional (7PM - 10PM)"
                subject={day.evening.subject}
                items={day.evening.tasks}
                current={isCurrentDay && activeBlock === 'evening'}
                kind="evening"
              />
            </div>

            <div className="lg:col-span-2 mt-2">
              <div className="bg-indigo-900 text-white p-5 rounded-xl shadow-lg flex items-start sm:items-center gap-4">
                <div className="bg-indigo-700 p-3 rounded-lg flex-shrink-0">
                  <Award className="w-7 h-7 text-yellow-400" />
                </div>
                <div>
                  <span className="text-xs font-bold text-indigo-300 uppercase tracking-widest">Crucial Daily Goal</span>
                  <p className="text-white text-base sm:text-lg font-bold mt-1 leading-tight">{day.goal}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default function App() {
  const [schedule, setSchedule] = useState(() => {
    const saved = safeRead('l1t2-schedule', '');
    if (!saved) return INITIAL_SCHEDULE;
    try {
      const parsed = JSON.parse(saved);
      return validateScheduleShape(parsed) ? parsed : INITIAL_SCHEDULE;
    } catch {
      return INITIAL_SCHEDULE;
    }
  });

  const [currentTime, setCurrentTime] = useState(new Date());
  const [startDate, setStartDate] = useState(() => safeRead('l1t2-start-date', dhakaDateStamp()));
  const [expandedId, setExpandedId] = useState(1);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    safeWrite('l1t2-schedule', JSON.stringify(schedule));
  }, [schedule]);

  useEffect(() => {
    safeWrite('l1t2-start-date', startDate);
  }, [startDate]);

  const dhakaParts = useMemo(() => getDhakaParts(currentTime), [currentTime]);
  const currentHour = dhakaParts.hour;

  const currentDayNumber = useMemo(() => {
    const start = new Date(`${startDate}T00:00:00`);
    const today = new Date(`${dhakaParts.year}-${String(dhakaParts.month).padStart(2, '0')}-${String(dhakaParts.day).padStart(2, '0')}T00:00:00`);
    const diff = Math.floor((today.getTime() - start.getTime()) / 86400000) + 1;
    return clampDay(diff);
  }, [dhakaParts, startDate]);

  useEffect(() => {
    setExpandedId(currentDayNumber);
  }, [currentDayNumber]);

  const progress = useMemo(() => {
    const completedDays = schedule.filter((item) => item.completed).length;
    return Math.round((completedDays / schedule.length) * 100);
  }, [schedule]);

  const activeBlock = useMemo(() => {
    if (currentHour >= 8 && currentHour < 12) return 'morning';
    if (currentHour >= 14 && currentHour < 17) return 'afternoon';
    if (currentHour >= 19 && currentHour < 22) return 'evening';
    return 'none';
  }, [currentHour]);

  const toggleComplete = (id, event) => {
    event.stopPropagation();
    setSchedule((prev) => prev.map((item) => (item.id === id ? { ...item, completed: !item.completed } : item)));
  };

  const resetProgress = () => {
    setSchedule(INITIAL_SCHEDULE);
    setStartDate(dhakaDateStamp());
    setExpandedId(1);
  };

  if (!scheduleShapeIsValid) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
        <div className="max-w-lg rounded-2xl border border-red-200 bg-white p-6 shadow-lg">
          <h1 className="text-xl font-bold text-red-700">Schedule data is invalid</h1>
          <p className="mt-2 text-slate-700">
            The built-in schedule failed validation. Please restore the schedule array before rendering the tracker.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans pb-16">
      <header className="bg-white border-b border-slate-300 shadow-sm relative">
        <div className="max-w-6xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between mb-4 border-b border-slate-100 pb-3 gap-2">
            <div className="flex items-center gap-2 text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg text-sm font-bold border border-indigo-100">
              <MapPin className="w-4 h-4" />
              <span>Dhaka, Bangladesh</span>
            </div>
            <div className="flex items-center gap-2 text-slate-700 bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg text-sm font-bold shadow-inner">
              <Clock className="w-4 h-4 text-emerald-600 animate-pulse" />
              <span className="font-mono text-base tracking-wide text-slate-800">{formatDhakaClock(dhakaParts)}</span>
              <span className="text-slate-400 font-normal ml-1 border-l border-slate-300 pl-2">BST</span>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-extrabold text-slate-900 flex items-center tracking-tight">
                <Terminal className="w-8 h-8 mr-3 text-indigo-600" />
                Level 1 Term 2 Masterplan
              </h1>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">Dynamic Tracker</span>
                <span className="px-2 py-0.5 rounded text-xs font-bold bg-indigo-100 text-indigo-700">
                  Currently on Day {currentDayNumber}
                </span>
                <span className="px-2 py-0.5 rounded text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200">
                  Start Date: {startDate}
                </span>
              </div>
            </div>

            <div className="flex flex-col gap-3 lg:w-[380px] mt-2 lg:mt-0">
              <div className="flex justify-between items-center text-sm font-bold">
                <span className="text-slate-700 uppercase tracking-wide">Completion</span>
                <span className="text-indigo-600 text-lg">{progress}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden shadow-inner">
                <div className="bg-indigo-600 h-3 rounded-full transition-all duration-700 ease-out relative" style={{ width: `${progress}%` }}>
                  <div
                    className="absolute inset-0 bg-white opacity-20"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(0,0,0,0.1) 10px, rgba(0,0,0,0.1) 20px)',
                    }}
                  />
                </div>
              </div>
              <div className="flex gap-2 flex-wrap">
                <button
                  onClick={() => setStartDate(dhakaDateStamp())}
                  className="px-3 py-2 rounded-lg text-sm font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition"
                >
                  Restart from Today
                </button>
                <button
                  onClick={resetProgress}
                  className="px-3 py-2 rounded-lg text-sm font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 transition"
                >
                  Reset All
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <AnalysisPanel schedule={schedule} currentDayNumber={currentDayNumber} progress={progress} activeBlock={activeBlock} />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-5 relative z-10">
        {schedule.map((day) => {
          const isExpanded = expandedId === day.id;
          const isCompleted = day.completed;
          const isCurrentDay = day.id === currentDayNumber;

          return (
            <DayCard
              key={day.id}
              day={day}
              isExpanded={isExpanded}
              isCompleted={isCompleted}
              isCurrentDay={isCurrentDay}
              activeBlock={activeBlock}
              onToggleExpand={() => setExpandedId(isExpanded ? null : day.id)}
              onToggleComplete={(event) => toggleComplete(day.id, event)}
            />
          );
        })}
      </main>

      {progress === 100 ? (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-8 py-4 rounded-full shadow-2xl flex items-center gap-3 border-2 border-yellow-400 z-50">
          <Award className="text-yellow-400 w-8 h-8 animate-pulse" />
          <div className="flex flex-col">
            <span className="font-black text-lg leading-none uppercase tracking-wide">Syllabus Completed</span>
            <span className="text-sm text-slate-300 font-medium mt-1">You are ready to dominate the exams.</span>
          </div>
        </div>
      ) : null}
    </div>
  );
}
