import { Activity } from '../lib/types';

// Course-specific question banks
export const courseQuestions: Record<string, Activity[]> = {
  'fractions': [
    { id: 'f1', type: 'mcq', difficulty: 1, prompt: 'What is 1/3 + 1/6?', choices: ['1/2','2/3','1/6','5/6'], answer: '1/2', hint: 'Find LCM of denominators.' },
    { id: 'f2', type: 'input', difficulty: 1, prompt: 'Fill: 2/5 + 1/5 = ___', answer: '3/5', hint: 'Same denominator → add numerators.' },
    { id: 'f3', type: 'mcq', difficulty: 1, prompt: 'Which is bigger: 1/2 or 1/3?', choices: ['1/2','1/3'], answer: '1/2', hint: 'Visual area comparison.' },
    { id: 'f4', type: 'mcq', difficulty: 2, prompt: 'Add: 3/8 + 1/4 = ?', choices: ['1/2','5/8','3/4','7/8'], answer: '5/8', hint: 'Convert 1/4 to 2/8.' },
    { id: 'f5', type: 'input', difficulty: 2, prompt: 'Fill: 5/6 + 1/3 = ___', answer: '7/6', hint: 'Common denominator 6.' },
    { id: 'f6', type: 'mcq', difficulty: 2, prompt: 'Which is larger: 5/7 or 4/6?', choices: ['5/7','4/6','Equal'], answer: '4/6', hint: 'Cross-multiply to compare.' },
    { id: 'f7', type: 'input', difficulty: 3, prompt: 'Fill: 7/12 + 5/8 = ___', answer: '41/24', hint: 'LCM of 12 and 8 is 24.' },
    { id: 'f8', type: 'mcq', difficulty: 3, prompt: 'Subtract: 3/4 - 1/6 = ?', choices: ['7/12','5/12','2/3','1/2'], answer: '7/12', hint: 'Find common denominator 12.' },
    { id: 'f9', type: 'tip', difficulty: 1, prompt: 'Tip: To add fractions, always find a common denominator first.' },
    { id: 'f10', type: 'break', difficulty: 0, prompt: 'Take 20s to stretch and breathe.' }
  ],

  'algebra-basics': [
    { id: 'a1', type: 'mcq', difficulty: 1, prompt: 'What is x + 5 = 12?', choices: ['x = 7','x = 17','x = 6','x = 8'], answer: 'x = 7', hint: 'Subtract 5 from both sides.' },
    { id: 'a2', type: 'input', difficulty: 1, prompt: 'Solve: 2x = 10, x = ___', answer: '5', hint: 'Divide both sides by 2.' },
    { id: 'a3', type: 'mcq', difficulty: 1, prompt: 'Simplify: 3x + 2x = ?', choices: ['5x','6x','5x²','x'], answer: '5x', hint: 'Combine like terms.' },
    { id: 'a4', type: 'input', difficulty: 2, prompt: 'Solve: x - 3 = 8, x = ___', answer: '11', hint: 'Add 3 to both sides.' },
    { id: 'a5', type: 'mcq', difficulty: 2, prompt: 'What is 2(x + 3) = ?', choices: ['2x + 6','2x + 3','x + 6','2x + 5'], answer: '2x + 6', hint: 'Distribute the 2.' },
    { id: 'a6', type: 'input', difficulty: 2, prompt: 'Solve: 3x + 1 = 13, x = ___', answer: '4', hint: 'Subtract 1, then divide by 3.' },
    { id: 'a7', type: 'mcq', difficulty: 3, prompt: 'Solve: 2x - 5 = 3x + 1', choices: ['x = -6','x = 6','x = -4','x = 4'], answer: 'x = -6', hint: 'Move variables to one side.' },
    { id: 'a8', type: 'input', difficulty: 3, prompt: 'Solve: 4(x - 2) = 12, x = ___', answer: '5', hint: 'Divide by 4, then add 2.' },
    { id: 'a9', type: 'tip', difficulty: 1, prompt: 'Tip: Always perform the same operation on both sides of an equation.' },
    { id: 'a10', type: 'break', difficulty: 0, prompt: 'Take 20s to stretch and breathe.' }
  ],

  'geometry-shapes': [
    { id: 'g1', type: 'mcq', difficulty: 1, prompt: 'How many sides does a triangle have?', choices: ['3','4','5','6'], answer: '3', hint: 'Tri- means three.' },
    { id: 'g2', type: 'input', difficulty: 1, prompt: 'A square has ___ equal sides.', answer: '4', hint: 'Squares have 4 equal sides.' },
    { id: 'g3', type: 'mcq', difficulty: 1, prompt: 'What is the sum of angles in a triangle?', choices: ['180°','90°','360°','270°'], answer: '180°', hint: 'Triangle angle sum theorem.' },
    { id: 'g4', type: 'mcq', difficulty: 2, prompt: 'A rectangle has how many right angles?', choices: ['4','3','2','1'], answer: '4', hint: 'All angles in a rectangle are 90°.' },
    { id: 'g5', type: 'input', difficulty: 2, prompt: 'A circle has ___ degrees.', answer: '360', hint: 'Full circle = 360 degrees.' },
    { id: 'g6', type: 'mcq', difficulty: 2, prompt: 'What is the area of a square with side 5?', choices: ['25','20','15','10'], answer: '25', hint: 'Area = side × side.' },
    { id: 'g7', type: 'input', difficulty: 3, prompt: 'Area of rectangle: length=8, width=6, area = ___', answer: '48', hint: 'Area = length × width.' },
    { id: 'g8', type: 'mcq', difficulty: 3, prompt: 'What is the perimeter of a square with side 7?', choices: ['28','49','14','21'], answer: '28', hint: 'Perimeter = 4 × side.' },
    { id: 'g9', type: 'tip', difficulty: 1, prompt: 'Tip: Remember formulas: Area = length × width, Perimeter = 2(length + width).' },
    { id: 'g10', type: 'break', difficulty: 0, prompt: 'Take 20s to stretch and breathe.' }
  ],

  'physics-motion': [
    { id: 'p1', type: 'mcq', difficulty: 1, prompt: 'What is the unit of speed?', choices: ['m/s','m','s','kg'], answer: 'm/s', hint: 'Speed = distance/time.' },
    { id: 'p2', type: 'input', difficulty: 1, prompt: 'If you travel 100m in 20s, speed = ___ m/s', answer: '5', hint: 'Speed = distance ÷ time.' },
    { id: 'p3', type: 'mcq', difficulty: 1, prompt: 'What force pulls objects down?', choices: ['Gravity','Magnetism','Friction','Electric'], answer: 'Gravity', hint: 'Earth pulls objects toward its center.' },
    { id: 'p4', type: 'mcq', difficulty: 2, prompt: 'What is acceleration?', choices: ['Change in speed','Change in direction','Both A and B','None'], answer: 'Both A and B', hint: 'Acceleration is change in velocity.' },
    { id: 'p5', type: 'input', difficulty: 2, prompt: 'A car accelerates from 0 to 20 m/s in 10s. Acceleration = ___ m/s²', answer: '2', hint: 'Acceleration = change in velocity ÷ time.' },
    { id: 'p6', type: 'mcq', difficulty: 2, prompt: 'What is Newton\'s First Law?', choices: ['Inertia','Action-Reaction','Force = Mass × Acceleration','None'], answer: 'Inertia', hint: 'Objects at rest stay at rest.' },
    { id: 'p7', type: 'input', difficulty: 3, prompt: 'Force = 50N, Mass = 10kg, Acceleration = ___ m/s²', answer: '5', hint: 'F = ma, so a = F/m.' },
    { id: 'p8', type: 'mcq', difficulty: 3, prompt: 'What is momentum?', choices: ['Mass × Velocity','Mass × Acceleration','Force × Time','None'], answer: 'Mass × Velocity', hint: 'Momentum = mass × velocity.' },
    { id: 'p9', type: 'tip', difficulty: 1, prompt: 'Tip: Remember the formulas: Speed = distance/time, Force = mass × acceleration.' },
    { id: 'p10', type: 'break', difficulty: 0, prompt: 'Take 20s to stretch and breathe.' }
  ],

  'chemistry-basics': [
    { id: 'c1', type: 'mcq', difficulty: 1, prompt: 'What is the smallest unit of matter?', choices: ['Atom','Molecule','Element','Compound'], answer: 'Atom', hint: 'Atoms are the building blocks.' },
    { id: 'c2', type: 'input', difficulty: 1, prompt: 'Water is H₂O. How many hydrogen atoms?', answer: '2', hint: 'The subscript 2 means 2 hydrogen atoms.' },
    { id: 'c3', type: 'mcq', difficulty: 1, prompt: 'What is the chemical symbol for oxygen?', choices: ['O','Ox','Og','Ox'], answer: 'O', hint: 'O is the symbol for oxygen.' },
    { id: 'c4', type: 'mcq', difficulty: 2, prompt: 'What happens in a chemical reaction?', choices: ['Atoms rearrange','Atoms disappear','Atoms multiply','Nothing'], answer: 'Atoms rearrange', hint: 'Atoms are conserved but rearrange.' },
    { id: 'c5', type: 'input', difficulty: 2, prompt: 'CO₂ has how many oxygen atoms?', answer: '2', hint: 'The subscript 2 after O means 2 oxygen atoms.' },
    { id: 'c6', type: 'mcq', difficulty: 2, prompt: 'What is the pH of pure water?', choices: ['7','0','14','1'], answer: '7', hint: 'Pure water is neutral (pH 7).' },
    { id: 'c7', type: 'input', difficulty: 3, prompt: 'Balance: H₂ + O₂ → H₂O. Coefficient for H₂ = ___', answer: '2', hint: '2H₂ + O₂ → 2H₂O balances the equation.' },
    { id: 'c8', type: 'mcq', difficulty: 3, prompt: 'What is an ion?', choices: ['Charged atom','Neutral atom','Molecule','Compound'], answer: 'Charged atom', hint: 'Ions have gained or lost electrons.' },
    { id: 'c9', type: 'tip', difficulty: 1, prompt: 'Tip: Chemical formulas show the number of atoms using subscripts.' },
    { id: 'c10', type: 'break', difficulty: 0, prompt: 'Take 20s to stretch and breathe.' }
  ],

  'biology-cells': [
    { id: 'b1', type: 'mcq', difficulty: 1, prompt: 'What is the basic unit of life?', choices: ['Cell','Tissue','Organ','Organism'], answer: 'Cell', hint: 'All living things are made of cells.' },
    { id: 'b2', type: 'input', difficulty: 1, prompt: 'The cell membrane controls what enters and ___ the cell.', answer: 'exits', hint: 'Membrane controls movement in and out.' },
    { id: 'b3', type: 'mcq', difficulty: 1, prompt: 'What is the control center of the cell?', choices: ['Nucleus','Cytoplasm','Membrane','Mitochondria'], answer: 'Nucleus', hint: 'Nucleus contains genetic material.' },
    { id: 'b4', type: 'mcq', difficulty: 2, prompt: 'What produces energy in the cell?', choices: ['Mitochondria','Nucleus','Ribosome','Vacuole'], answer: 'Mitochondria', hint: 'Mitochondria are the powerhouses.' },
    { id: 'b5', type: 'input', difficulty: 2, prompt: 'Plant cells have a cell ___ for support.', answer: 'wall', hint: 'Cell wall provides structure in plants.' },
    { id: 'b6', type: 'mcq', difficulty: 2, prompt: 'What makes proteins in the cell?', choices: ['Ribosomes','Mitochondria','Nucleus','Vacuole'], answer: 'Ribosomes', hint: 'Ribosomes are protein factories.' },
    { id: 'b7', type: 'input', difficulty: 3, prompt: 'The process where cells divide is called ___.', answer: 'mitosis', hint: 'Mitosis is cell division.' },
    { id: 'b8', type: 'mcq', difficulty: 3, prompt: 'What is photosynthesis?', choices: ['Making food','Breaking food','Moving','Reproducing'], answer: 'Making food', hint: 'Plants make food using sunlight.' },
    { id: 'b9', type: 'tip', difficulty: 1, prompt: 'Tip: Plant cells have chloroplasts for photosynthesis, animal cells don\'t.' },
    { id: 'b10', type: 'break', difficulty: 0, prompt: 'Take 20s to stretch and breathe.' }
  ]
};
