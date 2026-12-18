import { MCQQuestion } from '../types/mcq';

export const UNIT_4_QUESTIONS: MCQQuestion[] = [
  {
    "id": "U4-Q1",
    "unit": 4,
    "question": "Classification in machine learning is primarily used to predict:",
    "options": {
      "A": "A discrete class or category",
      "B": "A continuous numerical value only",
      "C": "The number of rows in a dataset",
      "D": "The physical size of a dataset"
    },
    "correctAnswer": "A",
    "explanation": "Classification predicts discrete class labels or categories (e.g., spam vs. not spam, disease vs. healthy).",
    "verified": true
  },
  {
    "id": "U4-Q2",
    "unit": 4,
    "question": "Which of the following is an example of a classification problem?",
    "options": {
      "A": "Estimating a person's exact height",
      "B": "Predicting whether an email is spam or not spam",
      "C": "Predicting the exact price of a house",
      "D": "Predicting tomorrow's exact temperature"
    },
    "correctAnswer": "B",
    "explanation": "Predicting whether an email is spam or not spam is a discrete binary classification task; height, house price, and temperature are continuous regression tasks.",
    "verified": true
  },
  {
    "id": "U4-Q3",
    "unit": 4,
    "question": "A confusion matrix summarizes:",
    "options": {
      "A": "The regression coefficients",
      "B": "The counts of actual and predicted class outcomes",
      "C": "Only the training time of a model",
      "D": "Only the number of features"
    },
    "correctAnswer": "B",
    "explanation": "A confusion matrix tabulates the counts of actual classes versus predicted classes (TP, FP, TN, FN).",
    "verified": true
  },
  {
    "id": "U4-Q4",
    "unit": 4,
    "question": "A True Positive (TP) occurs when:",
    "options": {
      "A": "The actual class is positive and the model predicts negative",
      "B": "The actual class is positive and the model predicts positive",
      "C": "Both actual and predicted classes are negative",
      "D": "The actual class is negative and the model predicts positive"
    },
    "correctAnswer": "B",
    "explanation": "A True Positive (TP) occurs when the true label is positive and the model correctly predicts positive.",
    "verified": true
  },
  {
    "id": "U4-Q5",
    "unit": 4,
    "question": "A False Positive (FP) occurs when:",
    "options": {
      "A": "The actual class is positive and the model predicts positive",
      "B": "The actual class is negative but the model predicts positive",
      "C": "The actual class is positive but the model predicts negative",
      "D": "The actual and predicted classes are both negative"
    },
    "correctAnswer": "B",
    "explanation": "A False Positive (FP) occurs when the true label is negative, but the model incorrectly predicts positive (Type I error).",
    "verified": true
  },
  {
    "id": "U4-Q6",
    "unit": 4,
    "question": "A False Negative (FN) occurs when:",
    "options": {
      "A": "The actual class is negative but the model predicts positive",
      "B": "The actual class is positive but the model predicts negative",
      "C": "Both actual and predicted classes are positive",
      "D": "Both actual and predicted classes are negative"
    },
    "correctAnswer": "B",
    "explanation": "A False Negative (FN) occurs when the true label is positive, but the model incorrectly predicts negative (Type II error).",
    "verified": true
  },
  {
    "id": "U4-Q7",
    "unit": 4,
    "question": "Classification accuracy represents:",
    "options": {
      "A": "The proportion of all predictions that are correct",
      "B": "Only the proportion of actual positives detected",
      "C": "Only the proportion of predicted positives that are correct",
      "D": "The number of features selected"
    },
    "correctAnswer": "A",
    "explanation": "Accuracy is the fraction of all predictions that are correct: (TP + TN) / (TP + TN + FP + FN).",
    "verified": true
  },
  {
    "id": "U4-Q8",
    "unit": 4,
    "question": "Precision answers the question:",
    "options": {
      "A": "How many total predictions were made?",
      "B": "Of all actual positives, how many were detected?",
      "C": "Of the instances predicted positive, how many are actually positive?",
      "D": "How deep is the decision tree?"
    },
    "correctAnswer": "C",
    "explanation": "Precision = TP / (TP + FP), measuring what proportion of instances predicted as positive are actually positive.",
    "verified": true
  },
  {
    "id": "U4-Q9",
    "unit": 4,
    "question": "Recall measures:",
    "options": {
      "A": "The proportion of actual positive instances correctly identified",
      "B": "The proportion of all predictions that are correct",
      "C": "The number of negative predictions only",
      "D": "The average depth of a tree"
    },
    "correctAnswer": "A",
    "explanation": "Recall (Sensitivity) = TP / (TP + FN), measuring what proportion of actual positive instances were correctly detected.",
    "verified": true
  },
  {
    "id": "U4-Q10",
    "unit": 4,
    "question": "The F1-score is the:",
    "options": {
      "A": "Product of accuracy and precision",
      "B": "Difference between precision and recall",
      "C": "Harmonic mean of precision and recall",
      "D": "Arithmetic mean of accuracy and recall"
    },
    "correctAnswer": "C",
    "explanation": "The F1-score is the harmonic mean of precision and recall: 2 * (Precision * Recall) / (Precision + Recall).",
    "verified": true
  },
  {
    "id": "U4-Q11",
    "unit": 4,
    "question": "When classes are highly imbalanced, which statement is most appropriate?",
    "options": {
      "A": "Accuracy is always sufficient",
      "B": "Accuracy alone may give a misleading view of model performance",
      "C": "Precision and recall cannot be calculated",
      "D": "A confusion matrix cannot be used"
    },
    "correctAnswer": "B",
    "explanation": "On imbalanced datasets (e.g., 99% negative, 1% positive), a trivial model predicting all negative gets 99% accuracy, so accuracy alone is misleading.",
    "verified": true
  },
  {
    "id": "U4-Q12",
    "unit": 4,
    "question": "A decision tree makes predictions by:",
    "options": {
      "A": "Following decision rules from the root toward a leaf node",
      "B": "Fitting only a straight regression line",
      "C": "Randomly selecting a class",
      "D": "Calculating only Euclidean distance"
    },
    "correctAnswer": "A",
    "explanation": "A decision tree classifies an instance by testing feature conditions from the root node down through branches until reaching a leaf node.",
    "verified": true
  },
  {
    "id": "U4-Q13",
    "unit": 4,
    "question": "In a decision tree, an internal node generally represents:",
    "options": {
      "A": "The final predicted class only",
      "B": "The learning rate",
      "C": "The complete training dataset",
      "D": "A test or condition on a feature"
    },
    "correctAnswer": "D",
    "explanation": "Each internal node in a decision tree tests a condition on a specific input feature and splits the data into branches.",
    "verified": true
  },
  {
    "id": "U4-Q14",
    "unit": 4,
    "question": "A leaf node in a classification tree usually represents:",
    "options": {
      "A": "A regression residual",
      "B": "A predicted class or class distribution",
      "C": "A feature-splitting condition",
      "D": "A distance metric"
    },
    "correctAnswer": "B",
    "explanation": "A leaf (terminal) node in a classification tree outputs the predicted class label or class probability distribution.",
    "verified": true
  },
  {
    "id": "U4-Q15",
    "unit": 4,
    "question": "The purpose of selecting a split in a decision tree is to:",
    "options": {
      "A": "Increase impurity deliberately",
      "B": "Make every branch identical",
      "C": "Create child nodes with improved class purity",
      "D": "Remove the target variable"
    },
    "correctAnswer": "C",
    "explanation": "Decision tree splitting aims to partition data so that child nodes are purer (more homogeneous in class labels) than the parent node.",
    "verified": true
  },
  {
    "id": "U4-Q16",
    "unit": 4,
    "question": "Gini impurity is used in decision trees to measure:",
    "options": {
      "A": "The learning rate of boosting",
      "B": "The physical size of a tree",
      "C": "How mixed the classes are within a node",
      "D": "The distance between two samples"
    },
    "correctAnswer": "C",
    "explanation": "Gini impurity measures how mixed the class labels are in a node; lower Gini impurity means greater class purity.",
    "verified": true
  },
  {
    "id": "U4-Q17",
    "unit": 4,
    "question": "For a completely pure node, the Gini impurity is:",
    "options": {
      "A": "Undefined",
      "B": "1",
      "C": "0",
      "D": "Always 0.5"
    },
    "correctAnswer": "C",
    "explanation": "When all samples in a node belong to a single class (100% pure), Gini impurity = 1 - 1^2 = 0.",
    "verified": true
  },
  {
    "id": "U4-Q18",
    "unit": 4,
    "question": "A CART classification tree commonly uses which criterion for evaluating splits?",
    "options": {
      "A": "Euclidean distance only",
      "B": "Gini impurity",
      "C": "F1-score as the mandatory split criterion",
      "D": "Mean Absolute Error only"
    },
    "correctAnswer": "B",
    "explanation": "CART (Classification and Regression Trees) uses Gini impurity by default for classification splits.",
    "verified": true
  },
  {
    "id": "U4-Q19",
    "unit": 4,
    "question": "Increasing the maximum depth of a decision tree excessively can lead to:",
    "options": {
      "A": "Automatic class balancing",
      "B": "Removal of all features",
      "C": "Overfitting",
      "D": "Guaranteed underfitting"
    },
    "correctAnswer": "C",
    "explanation": "Allowing a decision tree to grow too deep lets it memorize noise in the training data, causing overfitting.",
    "verified": true
  },
  {
    "id": "U4-Q20",
    "unit": 4,
    "question": "Restricting the maximum depth of a decision tree is an example of:",
    "options": {
      "A": "Imputation",
      "B": "Bagging",
      "C": "One-hot encoding",
      "D": "Regularization or complexity control"
    },
    "correctAnswer": "D",
    "explanation": "Limiting `max_depth` constrains tree complexity and acts as regularization (pre-pruning) to prevent overfitting.",
    "verified": true
  },
  {
    "id": "U4-Q21",
    "unit": 4,
    "question": "Which hyperparameter can control the minimum number of samples required to split an internal node?",
    "options": {
      "A": "min_samples_split",
      "B": "classes_",
      "C": "n_features_in_",
      "D": "random_state only"
    },
    "correctAnswer": "A",
    "explanation": "In scikit-learn's decision trees, `min_samples_split` specifies the minimum number of samples required to split an internal node.",
    "verified": true
  },
  {
    "id": "U4-Q22",
    "unit": 4,
    "question": "Hyperparameter tuning is performed to:",
    "options": {
      "A": "Delete the test dataset",
      "B": "Change the true class labels",
      "C": "Guarantee perfect training accuracy",
      "D": "Find model settings that provide better generalization performance"
    },
    "correctAnswer": "D",
    "explanation": "Hyperparameter tuning searches for model configuration settings (like tree depth or learning rate) that maximize generalization on unseen data.",
    "verified": true
  },
  {
    "id": "U4-Q23",
    "unit": 4,
    "question": "Bagging primarily builds an ensemble by:",
    "options": {
      "A": "Training one model repeatedly on exactly the same errors",
      "B": "Using only one decision stump",
      "C": "Removing random samples permanently",
      "D": "Training multiple models on different bootstrap samples and combining their predictions"
    },
    "correctAnswer": "D",
    "explanation": "Bagging (Bootstrap Aggregating) trains multiple base models independently on different bootstrap (random with-replacement) samples and aggregates their predictions.",
    "verified": true
  },
  {
    "id": "U4-Q24",
    "unit": 4,
    "question": "The main purpose of bagging is often to:",
    "options": {
      "A": "Reduce variance and improve model stability",
      "B": "Eliminate the need for training data",
      "C": "Increase variance deliberately",
      "D": "Convert classification into regression"
    },
    "correctAnswer": "A",
    "explanation": "Averaging or voting across diverse bootstrap models reduces variance and improves stability compared to a single high-variance model.",
    "verified": true
  },
  {
    "id": "U4-Q25",
    "unit": 4,
    "question": "Random Forest is a well-known example of:",
    "options": {
      "A": "A nearest-neighbor algorithm",
      "B": "A single logistic regression model",
      "C": "A feature-scaling technique",
      "D": "A bagging-based ensemble of decision trees"
    },
    "correctAnswer": "D",
    "explanation": "Random Forest is an ensemble of decision trees built using bagging plus random feature subsets at each split.",
    "verified": true
  },
  {
    "id": "U4-Q26",
    "unit": 4,
    "question": "Boosting constructs an ensemble mainly by:",
    "options": {
      "A": "Building learners sequentially so later learners focus on earlier errors",
      "B": "Using only the nearest sample",
      "C": "Building all learners independently with no relation",
      "D": "Removing misclassified observations"
    },
    "correctAnswer": "A",
    "explanation": "Boosting trains weak learners sequentially, where each new learner focuses more heavily on the examples misclassified by previous learners.",
    "verified": true
  },
  {
    "id": "U4-Q27",
    "unit": 4,
    "question": "Which statement best distinguishes boosting from bagging?",
    "options": {
      "A": "Boosting cannot use decision trees",
      "B": "Bagging is a data-scaling method",
      "C": "Bagging always uses one model while boosting uses none",
      "D": "Boosting trains learners sequentially, whereas bagging can train base learners independently"
    },
    "correctAnswer": "D",
    "explanation": "The core distinction is that bagging trains base learners independently in parallel, whereas boosting trains them sequentially to correct prior errors.",
    "verified": true
  },
  {
    "id": "U4-Q28",
    "unit": 4,
    "question": "Logistic regression is commonly used for:",
    "options": {
      "A": "Classification, especially binary classification",
      "B": "Only clustering unlabeled data",
      "C": "Sorting a dataset",
      "D": "Only dimensionality reduction"
    },
    "correctAnswer": "A",
    "explanation": "Despite its name, Logistic Regression is a classification algorithm most commonly used for binary classification.",
    "verified": true
  },
  {
    "id": "U4-Q29",
    "unit": 4,
    "question": "In binary logistic regression, the model commonly estimates:",
    "options": {
      "A": "The number of bootstrap samples",
      "B": "The depth of a decision tree",
      "C": "The probability of belonging to a class",
      "D": "Only the Euclidean distance to neighbors"
    },
    "correctAnswer": "C",
    "explanation": "Binary logistic regression applies the sigmoid function to estimate the probability P(y = 1 | x) that an instance belongs to the positive class.",
    "verified": true
  },
  {
    "id": "U4-Q30",
    "unit": 4,
    "question": "K-Nearest Neighbors (KNN) classifies a new sample mainly using:",
    "options": {
      "A": "A sequence of decision-tree splits",
      "B": "Only the global mean of the target",
      "C": "Bootstrap aggregation",
      "D": "The classes of its nearby training samples"
    },
    "correctAnswer": "D",
    "explanation": "K-Nearest Neighbors (KNN) is an instance-based classifier that assigns a new point the majority class among its K closest training neighbors.",
    "verified": true
  }
];
