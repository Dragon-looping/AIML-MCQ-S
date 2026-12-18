import { MCQQuestion } from '../types/mcq';

export const UNIT_3_QUESTIONS: MCQQuestion[] = [
  {
    "id": "U3-Q1",
    "unit": 3,
    "question": "Machine learning can be described as a method that enables a computer to:",
    "options": {
      "A": "Replace all computer hardware",
      "B": "Learn patterns or functions from data",
      "C": "Operate without any data",
      "D": "Only execute manually written decision rules"
    },
    "correctAnswer": "B",
    "explanation": "Machine learning enables computers to learn patterns, relationships, or predictive functions directly from data rather than relying solely on hard-coded rules.",
    "verified": true
  },
  {
    "id": "U3-Q2",
    "unit": 3,
    "question": "In machine learning, function derivation from data means:",
    "options": {
      "A": "Converting software into hardware",
      "B": "Learning a relationship between inputs and outputs from examples",
      "C": "Removing all input variables",
      "D": "Writing every possible output manually"
    },
    "correctAnswer": "B",
    "explanation": "Deriving a function from data means learning a mapping from input features to output targets using training examples.",
    "verified": true
  },
  {
    "id": "U3-Q3",
    "unit": 3,
    "question": "A major difference between traditional software and machine learning is that machine learning:",
    "options": {
      "A": "Never requires input data",
      "B": "Does not use algorithms",
      "C": "Learns rules or patterns from data",
      "D": "Can work only with numerical outputs"
    },
    "correctAnswer": "C",
    "explanation": "Unlike traditional software where rules are explicitly programmed, machine learning infers rules or patterns automatically from data.",
    "verified": true
  },
  {
    "id": "U3-Q4",
    "unit": 3,
    "question": "In traditional programming, the programmer generally provides:",
    "options": {
      "A": "Explicit rules or logic to transform input into output",
      "B": "Only training data without any logic",
      "C": "Only predicted outputs",
      "D": "A trained model without data"
    },
    "correctAnswer": "A",
    "explanation": "In traditional programming, a human writes explicit logic/rules that process input data to produce outputs.",
    "verified": true
  },
  {
    "id": "U3-Q5",
    "unit": 3,
    "question": "Regression is mainly used when the target variable is:",
    "options": {
      "A": "Only textual",
      "B": "Always Boolean",
      "C": "Continuous or numerical",
      "D": "Always a class label"
    },
    "correctAnswer": "C",
    "explanation": "Regression predicts continuous numerical quantities (such as price, temperature, or height), unlike classification which predicts discrete categories.",
    "verified": true
  },
  {
    "id": "U3-Q6",
    "unit": 3,
    "question": "Simple linear regression models the relationship between:",
    "options": {
      "A": "Only categorical variables",
      "B": "Two dependent variables only",
      "C": "One independent variable and one dependent variable",
      "D": "No input and one output"
    },
    "correctAnswer": "C",
    "explanation": "Simple linear regression models a linear relationship between one independent (input) variable and one dependent (target) variable.",
    "verified": true
  },
  {
    "id": "U3-Q7",
    "unit": 3,
    "question": "The least squares method estimates regression parameters by minimizing:",
    "options": {
      "A": "The number of training samples",
      "B": "The sum of squared residuals",
      "C": "The maximum observed target value",
      "D": "The number of input features"
    },
    "correctAnswer": "B",
    "explanation": "Ordinary least squares finds the line parameters that minimize the sum of squared residuals (squared differences between actual and predicted values).",
    "verified": true
  },
  {
    "id": "U3-Q8",
    "unit": 3,
    "question": "In a regression model, a residual is:",
    "options": {
      "A": "The intercept of the regression line",
      "B": "The difference between an observed value and its predicted value",
      "C": "The average of all input values",
      "D": "The number of independent variables"
    },
    "correctAnswer": "B",
    "explanation": "A residual is the error for a single observation: the difference between the actual observed value and the model's predicted value.",
    "verified": true
  },
  {
    "id": "U3-Q9",
    "unit": 3,
    "question": "Which scikit-learn class is commonly used for ordinary linear regression?",
    "options": {
      "A": "LinearRegression",
      "B": "LabelEncoder",
      "C": "KMeans",
      "D": "DecisionTreeClassifier"
    },
    "correctAnswer": "A",
    "explanation": "In scikit-learn, `LinearRegression` (from `sklearn.linear_model`) implements ordinary least squares linear regression.",
    "verified": true
  },
  {
    "id": "U3-Q10",
    "unit": 3,
    "question": "The fit() method in scikit-learn is primarily used to:",
    "options": {
      "A": "Convert numerical data to text",
      "B": "Display a graph automatically",
      "C": "Delete the dataset",
      "D": "Train a model using the supplied data"
    },
    "correctAnswer": "D",
    "explanation": "In scikit-learn, calling `model.fit(X, y)` trains the estimator by learning parameters from the provided training data.",
    "verified": true
  },
  {
    "id": "U3-Q11",
    "unit": 3,
    "question": "Mean Squared Error (MSE) is calculated using:",
    "options": {
      "A": "The average of squared prediction errors",
      "B": "The largest prediction error only",
      "C": "The number of correct classes",
      "D": "The average of absolute input values"
    },
    "correctAnswer": "A",
    "explanation": "Mean Squared Error (MSE) is the average of the squared differences between actual target values and predicted values.",
    "verified": true
  },
  {
    "id": "U3-Q12",
    "unit": 3,
    "question": "Mean Absolute Error (MAE) measures:",
    "options": {
      "A": "The average absolute difference between actual and predicted values",
      "B": "The correlation between all features",
      "C": "Only positive prediction errors",
      "D": "The square root of every input feature"
    },
    "correctAnswer": "A",
    "explanation": "Mean Absolute Error (MAE) computes the average of the absolute differences between actual and predicted values.",
    "verified": true
  },
  {
    "id": "U3-Q13",
    "unit": 3,
    "question": "RMSE is obtained by taking:",
    "options": {
      "A": "The reciprocal of MSE",
      "B": "The square root of MSE",
      "C": "The mean of input features",
      "D": "The square of MAE"
    },
    "correctAnswer": "B",
    "explanation": "Root Mean Squared Error (RMSE) is the square root of MSE, bringing the error metric back to the original units of the target variable.",
    "verified": true
  },
  {
    "id": "U3-Q14",
    "unit": 3,
    "question": "Compared with MAE, MSE generally gives greater penalty to:",
    "options": {
      "A": "Categorical variables",
      "B": "Large prediction errors",
      "C": "Correct predictions",
      "D": "Small datasets"
    },
    "correctAnswer": "B",
    "explanation": "Because MSE squares each error before averaging, large errors are penalized much more heavily than in MAE.",
    "verified": true
  },
  {
    "id": "U3-Q15",
    "unit": 3,
    "question": "Multivariate or multiple linear regression uses:",
    "options": {
      "A": "Only one input variable",
      "B": "No dependent variable",
      "C": "Only categorical target values",
      "D": "Multiple independent variables to predict a dependent variable"
    },
    "correctAnswer": "D",
    "explanation": "Multiple (multivariate) linear regression uses two or more independent input features to predict a single continuous dependent variable.",
    "verified": true
  },
  {
    "id": "U3-Q16",
    "unit": 3,
    "question": "The bias-variance tradeoff concerns balancing:",
    "options": {
      "A": "Rows and columns only",
      "B": "Numerical and textual data only",
      "C": "Training data and file size",
      "D": "Underfitting and overfitting behavior"
    },
    "correctAnswer": "D",
    "explanation": "The bias-variance tradeoff is about balancing underfitting (high bias, overly simple model) and overfitting (high variance, overly complex model).",
    "verified": true
  },
  {
    "id": "U3-Q17",
    "unit": 3,
    "question": "A model with very high bias is more likely to:",
    "options": {
      "A": "Underfit the data",
      "B": "Have zero training error in all cases",
      "C": "Memorize the training data perfectly",
      "D": "Contain too many irrelevant samples"
    },
    "correctAnswer": "A",
    "explanation": "High bias means the model makes strong simplifying assumptions and fails to capture underlying patterns, resulting in underfitting.",
    "verified": true
  },
  {
    "id": "U3-Q18",
    "unit": 3,
    "question": "A model with very high variance is more likely to:",
    "options": {
      "A": "Always underfit",
      "B": "Overfit the training data",
      "C": "Have no model parameters",
      "D": "Ignore the training data"
    },
    "correctAnswer": "B",
    "explanation": "High variance means the model is overly sensitive to fluctuations in the training data, leading to overfitting and poor generalization.",
    "verified": true
  },
  {
    "id": "U3-Q19",
    "unit": 3,
    "question": "Training a machine-learning model means:",
    "options": {
      "A": "Removing all model parameters",
      "B": "Using only test data to change the answers",
      "C": "Using training data to estimate or learn model parameters",
      "D": "Manually entering every prediction"
    },
    "correctAnswer": "C",
    "explanation": "Training a model means using the training dataset to learn or estimate the internal model parameters (such as weights and intercepts).",
    "verified": true
  },
  {
    "id": "U3-Q20",
    "unit": 3,
    "question": "A validation set is commonly used to:",
    "options": {
      "A": "Store only missing values",
      "B": "Replace all training data permanently",
      "C": "Guarantee zero error",
      "D": "Evaluate model choices and tune settings before final testing"
    },
    "correctAnswer": "D",
    "explanation": "A validation set is held out from training to compare models and tune hyperparameters before final evaluation on the test set.",
    "verified": true
  },
  {
    "id": "U3-Q21",
    "unit": 3,
    "question": "Cross-validation is useful because it:",
    "options": {
      "A": "Evaluates a model across multiple train-validation splits",
      "B": "Always produces 100% accuracy",
      "C": "Uses only one data point for training",
      "D": "Eliminates the need for any data"
    },
    "correctAnswer": "A",
    "explanation": "Cross-validation evaluates a model across multiple train-validation splits, giving a more reliable estimate of generalization performance.",
    "verified": true
  },
  {
    "id": "U3-Q22",
    "unit": 3,
    "question": "In k-fold cross-validation, the dataset is divided into:",
    "options": {
      "A": "Only one training sample",
      "B": "Exactly two features",
      "C": "k subsets or folds",
      "D": "k target variables"
    },
    "correctAnswer": "C",
    "explanation": "In k-fold cross-validation, the dataset is partitioned into k equal-sized subsets (folds); each fold serves as validation once while the remaining k-1 folds train.",
    "verified": true
  },
  {
    "id": "U3-Q23",
    "unit": 3,
    "question": "Data quality problems can include:",
    "options": {
      "A": "Only well-scaled features",
      "B": "Only large sample size",
      "C": "Missing, noisy, inconsistent, or incorrect values",
      "D": "Only numerical attributes"
    },
    "correctAnswer": "C",
    "explanation": "Real-world datasets often suffer from quality issues such as missing entries, noise, duplicates, inconsistencies, or measurement errors.",
    "verified": true
  },
  {
    "id": "U3-Q24",
    "unit": 3,
    "question": "Imputation is the process of:",
    "options": {
      "A": "Replacing or estimating missing values",
      "B": "Sorting observations alphabetically",
      "C": "Removing every numerical feature",
      "D": "Creating only target variables"
    },
    "correctAnswer": "A",
    "explanation": "Imputation fills in missing values using estimates such as the mean, median, mode, or model-based predictions.",
    "verified": true
  },
  {
    "id": "U3-Q25",
    "unit": 3,
    "question": "An outlier is an observation that:",
    "options": {
      "A": "Differs substantially from the general pattern of the data",
      "B": "Contains only categorical values",
      "C": "Must always be deleted",
      "D": "Is always equal to the mean"
    },
    "correctAnswer": "A",
    "explanation": "An outlier is an observation that lies abnormally far from the rest of the data distribution.",
    "verified": true
  },
  {
    "id": "U3-Q26",
    "unit": 3,
    "question": "Feature scaling is used mainly to:",
    "options": {
      "A": "Increase the number of missing values",
      "B": "Remove the target variable",
      "C": "Bring numerical features to comparable scales",
      "D": "Convert every feature into a class label"
    },
    "correctAnswer": "C",
    "explanation": "Feature scaling (such as standardization or min-max normalization) puts numerical features on comparable scales so large-magnitude features do not dominate.",
    "verified": true
  },
  {
    "id": "U3-Q27",
    "unit": 3,
    "question": "One-hot encoding is commonly used to:",
    "options": {
      "A": "Compute RMSE",
      "B": "Detect every outlier",
      "C": "Calculate regression residuals",
      "D": "Represent categorical values using separate binary indicator columns"
    },
    "correctAnswer": "D",
    "explanation": "One-hot encoding converts each category of a categorical variable into a separate binary (0/1) indicator column.",
    "verified": true
  },
  {
    "id": "U3-Q28",
    "unit": 3,
    "question": "Correlation measures:",
    "options": {
      "A": "The size of a dataset in bytes",
      "B": "The number of missing values only",
      "C": "The exact causal effect between variables",
      "D": "The strength and direction of association between variables"
    },
    "correctAnswer": "D",
    "explanation": "Correlation quantifies the strength and direction (positive or negative) of a linear relationship between two variables.",
    "verified": true
  },
  {
    "id": "U3-Q29",
    "unit": 3,
    "question": "Feature creation refers to:",
    "options": {
      "A": "Using only the target as input",
      "B": "Deleting all original attributes",
      "C": "Replacing the dataset with random values",
      "D": "Constructing new informative variables from existing data"
    },
    "correctAnswer": "D",
    "explanation": "Feature creation (feature engineering) constructs new, informative input variables from existing raw attributes to improve model performance.",
    "verified": true
  },
  {
    "id": "U3-Q30",
    "unit": 3,
    "question": "Sampling refers to:",
    "options": {
      "A": "Replacing every missing value with zero",
      "B": "Selecting a subset of observations from a larger population or dataset",
      "C": "Fitting a regression line",
      "D": "Converting categories into binary columns"
    },
    "correctAnswer": "B",
    "explanation": "Sampling selects a representative subset of data points from a larger dataset or population for analysis or training.",
    "verified": true
  }
];
