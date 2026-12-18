import { MCQQuestion, UnitMeta } from '../types/mcq';
import { UNIT_1_QUESTIONS } from './unit1';
import { UNIT_2_QUESTIONS } from './unit2';
import { UNIT_3_QUESTIONS } from './unit3';
import { UNIT_4_QUESTIONS } from './unit4';
import { UNIT_5_QUESTIONS } from './unit5';

export const UNIT_METADATA: UnitMeta[] = [
  {
    unit: 1,
    title: 'Intelligent Agents & Foundations of AI',
    shortTitle: 'Intelligent Agents',
    description:
      'Foundations of AI, Turing Test, cognitive modelling, laws of thought, rational agents, percepts, task environments, and agent architectures.',
    totalQuestions: UNIT_1_QUESTIONS.length,
  },
  {
    unit: 2,
    title: 'Problem Solving & Search Algorithms',
    shortTitle: 'Search Algorithms',
    description:
      'Problem formulation, Vacuum World, 8-Queens, search trees, completeness and optimality, BFS, DFS, Uniform-Cost, Greedy, and A* search.',
    totalQuestions: UNIT_2_QUESTIONS.length,
  },
  {
    unit: 3,
    title: 'Machine Learning, Regression & Data Preprocessing',
    shortTitle: 'Regression & Data Prep',
    description:
      'ML vs traditional programming, linear and multiple regression, MSE/MAE/RMSE, bias-variance tradeoff, cross-validation, imputation, scaling, and encoding.',
    totalQuestions: UNIT_3_QUESTIONS.length,
  },
  {
    unit: 4,
    title: 'Classification, Decision Trees & Ensemble Methods',
    shortTitle: 'Classification & Ensembles',
    description:
      'Confusion matrix, precision, recall, F1-score, CART and Gini impurity, overfitting control, bagging, Random Forest, boosting, logistic regression, and KNN.',
    totalQuestions: UNIT_4_QUESTIONS.length,
  },
  {
    unit: 5,
    title: 'Cluster Analysis & Dimensionality Reduction',
    shortTitle: 'Clustering & Dim. Reduction',
    description:
      'Unsupervised learning, K-means, Bisecting K-means, agglomerative hierarchical clustering, dendrograms, linkage criteria, PCA, factor analysis, and embeddings.',
    totalQuestions: UNIT_5_QUESTIONS.length,
  },
];

export const ALL_QUESTIONS: MCQQuestion[] = [
  ...UNIT_1_QUESTIONS,
  ...UNIT_2_QUESTIONS,
  ...UNIT_3_QUESTIONS,
  ...UNIT_4_QUESTIONS,
  ...UNIT_5_QUESTIONS,
];

export const QUESTIONS_BY_ID: Record<string, MCQQuestion> = Object.fromEntries(
  ALL_QUESTIONS.map((q) => [q.id, q])
);

export function getQuestionsByUnit(unit: number): MCQQuestion[] {
  return ALL_QUESTIONS.filter((q) => q.unit === unit);
}
