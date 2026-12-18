import { MCQQuestion } from '../types/mcq';

export const UNIT_5_QUESTIONS: MCQQuestion[] = [
  {
    "id": "U5-Q1",
    "unit": 5,
    "question": "Cluster analysis is primarily used to:",
    "options": {
      "A": "Calculate only classification accuracy",
      "B": "Assign predefined labels using training examples",
      "C": "Group similar data objects together without predefined class labels",
      "D": "Predict a continuous target value"
    },
    "correctAnswer": "C",
    "explanation": "Cluster analysis is an unsupervised technique that groups similar data objects together without using predefined class labels.",
    "verified": true
  },
  {
    "id": "U5-Q2",
    "unit": 5,
    "question": "Clustering is generally considered a form of:",
    "options": {
      "A": "Regression analysis",
      "B": "Unsupervised learning",
      "C": "Reinforcement learning only",
      "D": "Supervised learning"
    },
    "correctAnswer": "B",
    "explanation": "Because clustering works on unlabeled data without target labels, it is a core form of unsupervised learning.",
    "verified": true
  },
  {
    "id": "U5-Q3",
    "unit": 5,
    "question": "Which clustering approach requires the number of clusters to be specified in advance in its basic form?",
    "options": {
      "A": "Agglomerative hierarchical clustering",
      "B": "Single-link hierarchical clustering only",
      "C": "Dendrogram construction",
      "D": "K-means clustering"
    },
    "correctAnswer": "D",
    "explanation": "Basic K-means requires the user to specify K (the number of clusters) beforehand, whereas basic hierarchical clustering builds a full tree without fixing K first.",
    "verified": true
  },
  {
    "id": "U5-Q4",
    "unit": 5,
    "question": "A well-formed cluster generally contains objects that are:",
    "options": {
      "A": "More similar to objects in the same cluster than to objects in other clusters",
      "B": "Randomly distributed among all groups",
      "C": "Completely identical in every attribute",
      "D": "Always linearly separable"
    },
    "correctAnswer": "A",
    "explanation": "A good cluster exhibits high intra-cluster similarity (objects within the cluster are similar) and low inter-cluster similarity.",
    "verified": true
  },
  {
    "id": "U5-Q5",
    "unit": 5,
    "question": "Which of the following describes a well-separated cluster?",
    "options": {
      "A": "All objects must have identical coordinates",
      "B": "Points in a cluster are closer to one another than to points outside the cluster",
      "C": "Clusters must contain exactly the same number of objects",
      "D": "Every point belongs to every cluster"
    },
    "correctAnswer": "B",
    "explanation": "A well-separated cluster is one where every point in the cluster is closer to all points in its own cluster than to any point in other clusters.",
    "verified": true
  },
  {
    "id": "U5-Q6",
    "unit": 5,
    "question": "Center-based clusters are commonly represented by:",
    "options": {
      "A": "A centroid or central representative",
      "B": "A confusion matrix",
      "C": "A regression coefficient",
      "D": "Only a class label"
    },
    "correctAnswer": "A",
    "explanation": "Center-based clustering (like K-means) represents each cluster by a central point, typically the centroid (mean) of its members.",
    "verified": true
  },
  {
    "id": "U5-Q7",
    "unit": 5,
    "question": "Density-based clustering views a cluster as:",
    "options": {
      "A": "A straight regression line",
      "B": "A dense region of data separated by lower-density regions",
      "C": "A group containing exactly K objects",
      "D": "A set determined only by a target class"
    },
    "correctAnswer": "B",
    "explanation": "Density-based clustering (such as DBSCAN) defines clusters as dense regions of points separated by regions of low point density.",
    "verified": true
  },
  {
    "id": "U5-Q8",
    "unit": 5,
    "question": "The basic K-means algorithm begins by:",
    "options": {
      "A": "Selecting K initial cluster centroids",
      "B": "Building a confusion matrix",
      "C": "Calculating principal components",
      "D": "Removing all numerical attributes"
    },
    "correctAnswer": "A",
    "explanation": "The standard K-means algorithm starts by selecting K initial centroids (often randomly from the data).",
    "verified": true
  },
  {
    "id": "U5-Q9",
    "unit": 5,
    "question": "During the assignment step of K-means, each data point is assigned to:",
    "options": {
      "A": "A randomly selected class label",
      "B": "Every centroid simultaneously",
      "C": "The nearest centroid",
      "D": "The farthest centroid"
    },
    "correctAnswer": "C",
    "explanation": "In the assignment step of K-means, each data point is assigned to the cluster whose centroid is nearest (typically by Euclidean distance).",
    "verified": true
  },
  {
    "id": "U5-Q10",
    "unit": 5,
    "question": "After assigning points to clusters in K-means, each centroid is typically updated using:",
    "options": {
      "A": "The mean of the points assigned to that cluster",
      "B": "The median of all target labels",
      "C": "A randomly generated value only",
      "D": "The maximum value in the entire dataset"
    },
    "correctAnswer": "A",
    "explanation": "In the update step of K-means, each centroid is recomputed as the mean (average) of all points currently assigned to that cluster.",
    "verified": true
  },
  {
    "id": "U5-Q11",
    "unit": 5,
    "question": "The objective of standard K-means is commonly to minimize:",
    "options": {
      "A": "The within-cluster sum of squared distances",
      "B": "The distance between every pair of centroids",
      "C": "The number of attributes in the dataset",
      "D": "The number of iterations to exactly one"
    },
    "correctAnswer": "A",
    "explanation": "Standard K-means minimizes the Sum of Squared Errors (SSE), i.e., the total within-cluster sum of squared distances from points to their centroids.",
    "verified": true
  },
  {
    "id": "U5-Q12",
    "unit": 5,
    "question": "One important issue with K-means is that its final result can depend on:",
    "options": {
      "A": "The order of columns in a printed table",
      "B": "The target class labels",
      "C": "Only the names of the attributes",
      "D": "The initial choice of centroids"
    },
    "correctAnswer": "D",
    "explanation": "Because K-means uses iterative local optimization, different initial centroid placements can lead to different final clusters.",
    "verified": true
  },
  {
    "id": "U5-Q13",
    "unit": 5,
    "question": "Running K-means with different initializations can help:",
    "options": {
      "A": "Guarantee that every cluster has the same size",
      "B": "Convert K-means into supervised learning",
      "C": "Remove the need to choose K",
      "D": "Reduce the chance of obtaining a poor local solution"
    },
    "correctAnswer": "D",
    "explanation": "Running K-means multiple times with different random initializations and picking the lowest-SSE result helps avoid poor local minima.",
    "verified": true
  },
  {
    "id": "U5-Q14",
    "unit": 5,
    "question": "K-means is particularly suitable for clusters that are approximately:",
    "options": {
      "A": "Spherical or globular and reasonably separated",
      "B": "Nested in a hierarchy by definition",
      "C": "Defined only by categorical labels",
      "D": "Arbitrarily shaped with highly varying densities in every case"
    },
    "correctAnswer": "A",
    "explanation": "K-means works best when clusters are roughly spherical (globular), similar in size, and well separated.",
    "verified": true
  },
  {
    "id": "U5-Q15",
    "unit": 5,
    "question": "K-means may perform poorly when clusters have:",
    "options": {
      "A": "Similar variance and size",
      "B": "Very different sizes, densities, or non-globular shapes",
      "C": "Clearly separated compact spherical shapes",
      "D": "Numerical attributes"
    },
    "correctAnswer": "B",
    "explanation": "K-means struggles with clusters of widely varying sizes, differing densities, or non-globular (elongated/crescent) shapes.",
    "verified": true
  },
  {
    "id": "U5-Q16",
    "unit": 5,
    "question": "Bisecting K-means starts with:",
    "options": {
      "A": "One cluster for every point followed only by merging",
      "B": "A dendrogram containing only leaf nodes",
      "C": "K completely labeled classes",
      "D": "All data points in a single cluster and repeatedly splits clusters"
    },
    "correctAnswer": "D",
    "explanation": "Bisecting K-means is a divisive variant that begins with all points in a single cluster and iteratively splits clusters until K clusters are formed.",
    "verified": true
  },
  {
    "id": "U5-Q17",
    "unit": 5,
    "question": "In Bisecting K-means, a selected cluster is usually divided into:",
    "options": {
      "A": "K subclusters at every split",
      "B": "Two subclusters",
      "C": "One unchanged cluster",
      "D": "Exactly three subclusters"
    },
    "correctAnswer": "B",
    "explanation": "At each step of Bisecting K-means, a chosen cluster is split into two subclusters using 2-means.",
    "verified": true
  },
  {
    "id": "U5-Q18",
    "unit": 5,
    "question": "Agglomerative hierarchical clustering initially treats:",
    "options": {
      "A": "All objects as one cluster",
      "B": "Only two objects as clusters",
      "C": "Every attribute as a cluster",
      "D": "Each data object as a separate cluster"
    },
    "correctAnswer": "D",
    "explanation": "Agglomerative (bottom-up) hierarchical clustering starts with each individual data point as its own singleton cluster.",
    "verified": true
  },
  {
    "id": "U5-Q19",
    "unit": 5,
    "question": "The main operation in agglomerative hierarchical clustering is to:",
    "options": {
      "A": "Repeatedly merge the most appropriate pair of clusters",
      "B": "Repeatedly split one cluster into two",
      "C": "Assign every point to the nearest fixed centroid",
      "D": "Remove one feature at each step"
    },
    "correctAnswer": "A",
    "explanation": "Agglomerative clustering repeatedly merges the two closest clusters until only a single cluster (or desired number of clusters) remains.",
    "verified": true
  },
  {
    "id": "U5-Q20",
    "unit": 5,
    "question": "A dendrogram is used to represent:",
    "options": {
      "A": "Regression residuals",
      "B": "The hierarchy of cluster merges or splits",
      "C": "Only the final K-means centroids",
      "D": "Classification errors"
    },
    "correctAnswer": "B",
    "explanation": "A dendrogram is a tree-like diagram that illustrates the nested sequence of cluster merges or splits in hierarchical clustering.",
    "verified": true
  },
  {
    "id": "U5-Q21",
    "unit": 5,
    "question": "In single-link hierarchical clustering, the distance between two clusters is based on:",
    "options": {
      "A": "The minimum distance between a pair of points from the two clusters",
      "B": "The maximum distance between any two points",
      "C": "Only the distance between cluster means",
      "D": "The number of points in each cluster"
    },
    "correctAnswer": "A",
    "explanation": "Single-link (nearest-neighbor) defines the distance between two clusters as the minimum distance between any point in one cluster and any point in the other.",
    "verified": true
  },
  {
    "id": "U5-Q22",
    "unit": 5,
    "question": "In complete-link hierarchical clustering, cluster distance is based on:",
    "options": {
      "A": "The number of dimensions",
      "B": "The maximum distance between a pair of points from the two clusters",
      "C": "Only the first point in each cluster",
      "D": "The minimum pairwise distance"
    },
    "correctAnswer": "B",
    "explanation": "Complete-link (furthest-neighbor) defines cluster distance as the maximum distance between any pair of points across the two clusters.",
    "verified": true
  },
  {
    "id": "U5-Q23",
    "unit": 5,
    "question": "A key issue in hierarchical clustering is the choice of:",
    "options": {
      "A": "Target encoding only",
      "B": "Classification threshold only",
      "C": "Regression intercept only",
      "D": "Distance measure and linkage criterion"
    },
    "correctAnswer": "D",
    "explanation": "The resulting hierarchy in hierarchical clustering depends heavily on the chosen distance metric and linkage criterion (single, complete, average, Ward).",
    "verified": true
  },
  {
    "id": "U5-Q24",
    "unit": 5,
    "question": "One characteristic of traditional agglomerative hierarchical clustering is that:",
    "options": {
      "A": "It uses class labels during training",
      "B": "Centroids must always be randomly initialized",
      "C": "A merge made at an earlier stage is generally not undone later",
      "D": "It always requires K before constructing the hierarchy"
    },
    "correctAnswer": "C",
    "explanation": "Traditional agglomerative clustering is greedy: once two clusters are merged at an earlier step, that merge cannot be undone later.",
    "verified": true
  },
  {
    "id": "U5-Q25",
    "unit": 5,
    "question": "Dimensionality reduction aims to:",
    "options": {
      "A": "Convert every numerical feature to text",
      "B": "Create more missing values",
      "C": "Increase the number of features without limit",
      "D": "Represent data using fewer dimensions while retaining important information"
    },
    "correctAnswer": "D",
    "explanation": "Dimensionality reduction projects or transforms high-dimensional data into a lower-dimensional space while preserving essential structure or information.",
    "verified": true
  },
  {
    "id": "U5-Q26",
    "unit": 5,
    "question": "A major benefit of dimensionality reduction is that it can:",
    "options": {
      "A": "Always increase the number of samples",
      "B": "Reduce complexity and help remove redundant information",
      "C": "Eliminate the need for data preprocessing",
      "D": "Guarantee perfect predictions"
    },
    "correctAnswer": "B",
    "explanation": "Reducing dimensions lowers computational cost, mitigates the curse of dimensionality, and removes redundant or correlated features.",
    "verified": true
  },
  {
    "id": "U5-Q27",
    "unit": 5,
    "question": "Principal Component Analysis (PCA) transforms the original variables into:",
    "options": {
      "A": "Decision-tree leaves",
      "B": "K-means cluster IDs only",
      "C": "New orthogonal components that capture directions of variance",
      "D": "Predefined class labels"
    },
    "correctAnswer": "C",
    "explanation": "Principal Component Analysis (PCA) creates new orthogonal (uncorrelated) axes called principal components that capture directions of maximum variance.",
    "verified": true
  },
  {
    "id": "U5-Q28",
    "unit": 5,
    "question": "The first principal component in PCA is chosen to capture:",
    "options": {
      "A": "The number of clusters",
      "B": "The minimum possible variance in all cases",
      "C": "The maximum possible variance in the data",
      "D": "Only categorical information"
    },
    "correctAnswer": "C",
    "explanation": "In PCA, the first principal component is oriented along the direction that accounts for the largest possible variance in the data.",
    "verified": true
  },
  {
    "id": "U5-Q29",
    "unit": 5,
    "question": "Factor analysis is primarily used to:",
    "options": {
      "A": "Assign points to nearest centroids",
      "B": "Build a classification confusion matrix",
      "C": "Model observed variables using a smaller number of underlying latent factors",
      "D": "Calculate only Euclidean distance"
    },
    "correctAnswer": "C",
    "explanation": "Factor analysis models observed correlated variables as linear combinations of a smaller number of unobserved latent factors.",
    "verified": true
  },
  {
    "id": "U5-Q30",
    "unit": 5,
    "question": "Feature embedding generally refers to:",
    "options": {
      "A": "Sorting features alphabetically",
      "B": "Replacing features with class labels only",
      "C": "Mapping data into a new representation, often in a lower-dimensional feature space",
      "D": "Deleting all features from a dataset"
    },
    "correctAnswer": "C",
    "explanation": "Feature embedding maps data objects (such as words, graphs, or high-dimensional vectors) into a compact, typically lower-dimensional continuous vector space.",
    "verified": true
  }
];
